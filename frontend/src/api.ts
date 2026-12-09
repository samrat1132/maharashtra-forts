import type { Bounds,Filters, Fort, FortSummary } from './types';

const BASE = import.meta.env.VITE_API_URL;

export async function getFortsInBounds(
  b: Bounds,
  filters: Filters,
  signal?: AbortSignal
): Promise<FortSummary[]> {
  const query = new URLSearchParams({
    minLat: String(b.minLat),
    minLng: String(b.minLng),
    maxLat: String(b.maxLat),
    maxLng: String(b.maxLng),
  });
  filters.types.forEach((t) => query.append('type', t));
  filters.difficulties.forEach((d) => query.append('difficulty', d));

  const res = await fetch(`${BASE}/api/forts?${query}`, { signal });
  if (!res.ok) throw new Error(`Failed to load forts (${res.status})`);
  return res.json();
}

export async function getFort(id: number): Promise<Fort> {
  const res = await fetch(`${BASE}/api/forts/${id}`);
  if (!res.ok) throw new Error(`Failed to load fort (${res.status})`);
  return res.json();
}

export async function searchForts(q: string, signal?: AbortSignal): Promise<FortSummary[]> {
  const res = await fetch(`${BASE}/api/forts/search?q=${encodeURIComponent(q)}`, { signal });
  if (!res.ok) throw new Error(`Search failed (${res.status})`);
  return res.json();
}