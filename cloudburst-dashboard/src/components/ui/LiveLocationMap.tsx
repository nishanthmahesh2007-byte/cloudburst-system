import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useGeolocation } from '../../hooks/useGeolocation';
import { Loader2, MapPinOff } from 'lucide-react';

// Fix for default Leaflet marker icons not loading correctly in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Component to recenter map when location changes
const RecenterMap = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
};

export const LiveLocationMap: React.FC = () => {
  const { coordinates, error, loading } = useGeolocation();

  if (loading) {
    return (
      <div className="h-[400px] w-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
        <Loader2 className="animate-spin text-primary mb-4" size={32} />
        <p className="text-slate-500 font-medium animate-pulse">Acquiring GPS Signal...</p>
      </div>
    );
  }

  if (error || !coordinates) {
    return (
      <div className="h-[400px] w-full flex flex-col items-center justify-center bg-danger/5 rounded-2xl border border-danger/20">
        <MapPinOff className="text-danger mb-4" size={48} />
        <h3 className="text-lg font-bold text-danger mb-2">Location Unavailable</h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-md text-center">
          {error || 'Unable to fetch your location. Please check your browser permissions.'}
        </p>
      </div>
    );
  }

  return (
    <div className="h-[400px] w-full rounded-2xl overflow-hidden relative border border-slate-200 dark:border-slate-700 shadow-inner">
      {/* Live coordinates overlay */}
      <div className="absolute top-4 left-4 z-[400] bg-white/90 dark:bg-slate-800/90 backdrop-blur shadow-lg rounded-xl p-3 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-safe animate-pulse" />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Live GPS</span>
        </div>
        <div className="mt-1 text-sm font-mono text-slate-600 dark:text-slate-400">
          {coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}
        </div>
      </div>

      <MapContainer
        center={[coordinates.lat, coordinates.lng]}
        zoom={15}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap lat={coordinates.lat} lng={coordinates.lng} />
        <Marker position={[coordinates.lat, coordinates.lng]}>
          <Popup>
            <div className="text-center">
              <strong className="block text-primary">Your Location</strong>
              <span className="text-xs text-slate-500">Live Monitored</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};
