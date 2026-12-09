export interface FortSummary {
  id: number;
  name: string;
  fortType: string;
  latitude: number;
  longitude: number;
}

export interface Fort extends FortSummary {
  district: string;
  elevationM: number | null;
  difficulty: string | null;
  builtBy: string | null;
  description: string | null;
  imageUrl: string | null;
}

export interface Bounds {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

export interface Filters {
  types: string[];
  difficulties: string[];
}