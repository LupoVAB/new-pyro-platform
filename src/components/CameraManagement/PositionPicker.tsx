import L from 'leaflet';
import { Marker, useMapEvents } from 'react-leaflet';

import { cameraIcon } from '@/components/Common/Map/Icons';
import TemplateMap from '@/components/Common/Map/TemplateMap';

// Tuscany. Constant, because the map is recreated when its bounds change.
const DEFAULT_BOUNDS = L.latLngBounds([42.2, 9.7], [44.5, 12.4]);

interface PositionPickerProps {
  position: { lat: number; lon: number } | null;
  onPick: (lat: number, lon: number) => void;
}

const ClickHandler = ({ onPick }: Pick<PositionPickerProps, 'onPick'>) => {
  useMapEvents({
    click: ({ latlng }) => {
      const { lat, lng } = latlng.wrap();
      onPick(lat, lng);
    },
  });
  return null;
};

export const PositionPicker = ({ position, onPick }: PositionPickerProps) => (
  <TemplateMap bounds={DEFAULT_BOUNDS} height="350px">
    <ClickHandler onPick={onPick} />
    {position && (
      <Marker position={[position.lat, position.lon]} icon={cameraIcon} />
    )}
  </TemplateMap>
);
