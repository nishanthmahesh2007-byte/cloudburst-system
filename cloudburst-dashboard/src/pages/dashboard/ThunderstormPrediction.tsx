import React from 'react';
import { Card } from '../../components/ui/Card';
import { Zap, Wind, Compass, ShieldAlert } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const lightningData = [
  { time: '14:00', strikes: 2 },
  { time: '14:15', strikes: 5 },
  { time: '14:30', strikes: 15 },
  { time: '14:45', strikes: 45 },
  { time: '15:00', strikes: 80 },
];

export const ThunderstormPrediction: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Thunderstorm Prediction</h2>
        <p className="text-slate-500 dark:text-slate-400">Lightning and storm cell tracking</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <StormCard icon={<Zap className="text-warning" />} title="Lightning Prob." value="85%" />
        <StormCard icon={<Compass className="text-primary" />} title="Storm Direction" value="NE (45°)" />
        <StormCard icon={<Wind className="text-cyan" />} title="Storm Speed" value="45 km/h" />
        <StormCard icon={<ShieldAlert className="text-danger" />} title="Overall Risk" value="High" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card variant="solid" className="p-6">
          <h3 className="font-semibold text-lg mb-6 dark:text-white">Lightning Frequency (Strikes/15min)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lightningData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Line type="monotone" dataKey="strikes" stroke="#eab308" strokeWidth={3} dot={{ r: 4, fill: '#eab308' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="solid" className="p-6 relative overflow-hidden bg-slate-900">
          <h3 className="font-semibold text-lg mb-4 text-white">Live Weather Radar (Simulated)</h3>
          <div className="absolute inset-0 top-16 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/NWS_radar_mosaic.gif/640px-NWS_radar_mosaic.gif')] bg-cover bg-center opacity-40 mix-blend-screen" />
          <div className="relative z-10 flex items-center justify-center h-full pb-16">
            <div className="w-48 h-48 border border-white/20 rounded-full relative flex items-center justify-center">
              <div className="w-full h-px bg-white/20 absolute" />
              <div className="h-full w-px bg-white/20 absolute" />
              <div className="w-32 h-32 border border-white/20 rounded-full absolute" />
              <div className="w-16 h-16 border border-white/20 rounded-full absolute" />
              <div className="w-[50%] h-px bg-green-500 absolute right-[50%] origin-right animate-[spin_3s_linear_infinite]" style={{ transformOrigin: '100% 50%' }}>
                <div className="w-full h-24 bg-gradient-to-t from-green-500/0 to-green-500/40 absolute bottom-0" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const StormCard = ({ icon, title, value }: any) => (
  <Card variant="solid" className="p-4 flex flex-col items-center justify-center text-center gap-2">
    <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full mb-2">
      {icon}
    </div>
    <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h4>
    <span className="text-2xl font-bold dark:text-white">{value}</span>
  </Card>
);
