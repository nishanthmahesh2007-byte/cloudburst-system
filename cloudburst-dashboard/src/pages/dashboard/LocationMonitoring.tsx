import React from 'react';
import { Card } from '../../components/ui/Card';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Search, Filter } from 'lucide-react';
import { Input } from '../../components/ui/Input';

// Fix leaflet icon issues
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const locations = [
  { id: 1, name: 'North District', lat: 28.7041, lng: 77.1025, risk: 'High', temp: '28°C', desc: 'Cloudburst Warning Active' },
  { id: 2, name: 'South Valley', lat: 28.5355, lng: 77.2910, risk: 'Moderate', temp: '29°C', desc: 'Heavy Rain Expected' },
  { id: 3, name: 'East Village', lat: 28.6448, lng: 77.3231, risk: 'Low', temp: '30°C', desc: 'Clear Skies' },
];

export const LocationMonitoring: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Location Monitoring</h2>
          <p className="text-slate-500 dark:text-slate-400">Interactive vulnerability map</p>
        </div>
        <div className="flex gap-4">
          <Input placeholder="Search Location..." icon={<Search size={18} />} className="w-64" />
          <button className="p-3 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[600px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 relative z-0">
          <MapContainer center={[28.6139, 77.2090]} zoom={11} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {locations.map(loc => (
              <React.Fragment key={loc.id}>
                <Marker position={[loc.lat, loc.lng]}>
                  <Popup>
                    <div className="font-sans">
                      <h4 className="font-bold text-slate-800">{loc.name}</h4>
                      <p className="text-sm text-slate-600">{loc.desc}</p>
                      <p className="text-xs font-bold mt-1 text-danger">Risk: {loc.risk}</p>
                    </div>
                  </Popup>
                </Marker>
                {loc.risk === 'High' && (
                  <Circle center={[loc.lat, loc.lng]} radius={3000} pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.2 }} />
                )}
              </React.Fragment>
            ))}
          </MapContainer>
        </div>

        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {locations.map(loc => (
            <LocationCard key={loc.id} loc={loc} />
          ))}
        </div>
      </div>
    </div>
  );
};

const LocationCard = ({ loc }: any) => (
  <Card variant="solid" className="p-5 hover:border-primary/50 transition-colors cursor-pointer">
    <div className="flex justify-between items-start mb-3">
      <div>
        <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <MapPin size={18} className="text-primary" /> {loc.name}
        </h4>
        <p className="text-xs text-slate-500 mt-1">Lat: {loc.lat} • Lng: {loc.lng}</p>
      </div>
      <span className={`px-2 py-1 rounded text-xs font-bold ${
        loc.risk === 'High' ? 'bg-danger/10 text-danger' : 
        loc.risk === 'Moderate' ? 'bg-warning/10 text-warning' : 
        'bg-safe/10 text-safe'
      }`}>
        {loc.risk} Risk
      </span>
    </div>
    <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
      <span className="text-slate-600 dark:text-slate-400">{loc.desc}</span>
      <span className="font-bold dark:text-white">{loc.temp}</span>
    </div>
  </Card>
);
