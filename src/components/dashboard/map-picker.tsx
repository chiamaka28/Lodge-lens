import * as React from 'react';
import L from 'leaflet';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { LocateFixed } from 'lucide-react';
import { toast } from 'sonner';
import 'leaflet/dist/leaflet.css';

// Starting view when no pin is placed. Change this to the centre of your campus.
const DEFAULT_CENTER: [number, number] = [6.8634, 7.3867];

// An emoji pin avoids Leaflet's default marker images, which break with bundlers.
const pinIcon = L.divIcon({
  className: '',
  html: '<div style="font-size:30px;line-height:30px;text-align:center">📍</div>',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

interface MapPickerProps {
  latitude: number | null;
  longitude: number | null;
  onChange: (lat: number, lng: number) => void;
}

function ClickHandler({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// Pans the map when typed coordinates put the pin outside the current view.
function KeepPinInView({ lat, lng }: { lat: number | null; lng: number | null }) {
  const map = useMap();

  React.useEffect(() => {
    if (lat == null || lng == null) return;
    if (!map.getBounds().contains([lat, lng])) {
      map.setView([lat, lng], Math.max(map.getZoom(), 16));
    }
  }, [lat, lng, map]);

  return null;
}

export function MapPicker({ latitude, longitude, onChange }: MapPickerProps) {
  const hasPin = latitude != null && longitude != null;

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Location is not supported on this device');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => onChange(pos.coords.latitude, pos.coords.longitude),
      () => toast.error('Could not get your location. Tap the map instead.'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <div className="flex flex-col gap-2">
      {/* isolate keeps Leaflet's high z-index panes below the sticky header */}
      <div className="relative isolate z-0 h-64 overflow-hidden rounded-xl border border-[#e8e2d9] sm:h-80">
        <MapContainer
          center={hasPin ? [latitude, longitude] : DEFAULT_CENTER}
          zoom={hasPin ? 16 : 14}
          scrollWheelZoom={false}
          className="size-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClickHandler onPick={onChange} />
          <KeepPinInView lat={latitude} lng={longitude} />
          {hasPin && (
            <Marker
              position={[latitude, longitude]}
              icon={pinIcon}
              draggable
              eventHandlers={{
                dragend(e) {
                  const { lat, lng } = (e.target as L.Marker).getLatLng();
                  onChange(lat, lng);
                },
              }}
            />
          )}
        </MapContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-600">
          {hasPin
            ? 'Drag the pin or tap the map to adjust the location.'
            : 'Tap the map to drop a pin on your lodge.'}
        </p>
        <button
          type="button"
          onClick={useMyLocation}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e2d9] bg-off-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-[#f1ece4]"
        >
          <LocateFixed className="size-3.5" />
          Use my location
        </button>
      </div>
    </div>
  );
}
