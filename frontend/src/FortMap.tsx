import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { TYPE_COLORS } from './fortTypes';
import type { Bounds, FortSummary } from './types';

// Vite breaks Leaflet's default icon paths, so set them explicitly

const iconCache: Record<string, L.DivIcon> = {};
function iconFor(type: string) {
  if (!iconCache[type]) {
    const color = TYPE_COLORS[type] ?? '#6a1b9a';
    iconCache[type] = L.divIcon({
      className: 'fort-pin',
      html: `<span style="background:${color}"></span>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });
  }
  return iconCache[type];
}
function readBounds(map: L.Map): Bounds {
  const b = map.getBounds();
  return {
    minLat: b.getSouth(),
    minLng: b.getWest(),
    maxLat: b.getNorth(),
    maxLng: b.getEast(),
  };
}

// Reports the visible area whenever the map moves or zooms
function ViewportWatcher({ onChange }: { onChange: (b: Bounds) => void }) {
  const map = useMap();
  useMapEvents({ moveend: () => onChange(readBounds(map)) });
  useEffect(() => {
    onChange(readBounds(map));
  }, [map, onChange]);
  return null;
}

function FlyToController({ target }: { target: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 12, { duration: 1.2 });
  }, [map, target]);
  return null;
}

interface Props {
  forts: FortSummary[];
  flyTo: { lat: number; lng: number } | null;
  onBoundsChange: (b: Bounds) => void;
  onSelect: (id: number) => void;
}

export default function FortMap({ forts, flyTo, onBoundsChange, onSelect }: Props) {
    return (
    <MapContainer
      center={[19.0, 76.0]}
      zoom={7}
      minZoom={6}
      maxBounds={[[15.3, 72.4], [22.3, 81.1]]}
      maxBoundsViscosity={1}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ViewportWatcher onChange={onBoundsChange} />
      <FlyToController target={flyTo} />
      <MarkerClusterGroup chunkedLoading>
        {forts.map((f) => (
          <Marker
            key={f.id}
            icon={iconFor(f.fortType)}
            position={[f.latitude, f.longitude]}
            eventHandlers={{ click: () => onSelect(f.id) }}
          >
            <Tooltip>{f.name}</Tooltip>
          </Marker>
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
}