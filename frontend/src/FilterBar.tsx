import { DIFFICULTIES, TYPE_COLORS } from './fortTypes';
import type { Filters } from './types';

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((x) => x !== value) : [...list, value];
}

export default function FilterBar({ filters, onChange }: Props) {
  const active = filters.types.length > 0 || filters.difficulties.length > 0;

  return (
    <div className="filters">
      <div className="group">
        <strong>Type</strong>
        {Object.entries(TYPE_COLORS).map(([type, color]) => (
          <label key={type}>
            <input
              type="checkbox"
              checked={filters.types.includes(type)}
              onChange={() => onChange({ ...filters, types: toggle(filters.types, type) })}
            />
            <i style={{ background: color }} /> {type}
          </label>
        ))}
      </div>

      <div className="group">
        <strong>Difficulty</strong>
        {DIFFICULTIES.map((d) => (
          <label key={d}>
            <input
              type="checkbox"
              checked={filters.difficulties.includes(d)}
              onChange={() =>
                onChange({ ...filters, difficulties: toggle(filters.difficulties, d) })
              }
            />
            {d}
          </label>
        ))}
      </div>

      {active && (
        <button onClick={() => onChange({ types: [], difficulties: [] })}>Clear filters</button>
      )}
    </div>
  );
}