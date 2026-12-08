import { useEffect, useState } from 'react';
import { searchForts } from './api';
import type { FortSummary } from './types';

interface Props {
  onPick: (fort: FortSummary) => void;
}

export default function SearchBar({ onPick }: Props) {
  const [text, setText] = useState('');
  const [results, setResults] = useState<FortSummary[]>([]);
  const [open, setOpen] = useState(false);

  // Search 250ms after the user stops typing
  useEffect(() => {
    if (text.trim().length < 2) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchForts(text, controller.signal)
        .then((r) => {
          setResults(r);
          setOpen(true);
        })
        .catch(() => {});
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text]);

  function pick(fort: FortSummary) {
    setText(fort.name);
    setOpen(false);
    onPick(fort);
  }

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Search forts or districts..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
      />
      {open && (
        <ul>
          {results.length === 0 ? (
            <li className="empty">No forts found</li>
          ) : (
            results.map((f) => (
              <li key={f.id} onClick={() => pick(f)}>
                {f.name} <span>{f.fortType}</span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}