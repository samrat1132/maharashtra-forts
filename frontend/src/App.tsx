import { useEffect, useState } from 'react';
import FortMap from './FortMap';
import { getFort, getFortsInBounds } from './api';
import type { Bounds,Filters, Fort, FortSummary } from './types';
import './App.css';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';

export default function App() {
  const [bounds, setBounds] = useState<Bounds | null>(null);
  const [forts, setForts] = useState<FortSummary[]>([]);
  const [filters, setFilters] = useState<Filters>({ types: [], difficulties: [] });
  const [selected, setSelected] = useState<Fort | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [flyTo, setFlyTo] = useState<{ lat: number; lng: number } | null>(null);
  // Load forts for the visible area, waiting 300ms after the map stops moving
  useEffect(() => {
    if (!bounds) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      getFortsInBounds(bounds,filters, controller.signal)
        .then((data) => {
          setForts(data);
          setError(null);
        })
        .catch((e) => {
          if (e.name !== 'AbortError') setError(e.message);
        });
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [bounds,filters]);

  async function handleSelect(id: number) {
    try {
      setSelected(await getFort(id));
    } catch (e) {
      setError((e as Error).message);
    }
  }
  function handleSearchPick(fort: FortSummary) {
  setFlyTo({ lat: fort.latitude, lng: fort.longitude });
  handleSelect(fort.id);
}

  return (
    <div className="app">
<FortMap forts={forts} flyTo={flyTo} onBoundsChange={setBounds} onSelect={handleSelect} />
<SearchBar onPick={handleSearchPick} />
<FilterBar filters={filters} onChange={setFilters} />
      {error && <div className="error">{error}</div>}

      {selected && (
        <aside className="panel">
          <button className="close" onClick={() => setSelected(null)}>✕</button>
          <h2>{selected.name}</h2>
          <p className="sub">{selected.district} · {selected.fortType} fort</p>
          <dl>
            {selected.elevationM != null && (<><dt>Elevation</dt><dd>{selected.elevationM} m</dd></>)}
            {selected.difficulty && (<><dt>Trek difficulty</dt><dd>{selected.difficulty}</dd></>)}
            {selected.builtBy && (<><dt>Built by</dt><dd>{selected.builtBy}</dd></>)}
          </dl>
          {selected.description && <p>{selected.description}</p>}
        </aside>
      )}
    </div>
  );
}