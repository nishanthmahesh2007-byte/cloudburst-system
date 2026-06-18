import React from 'react';
import { Card } from '../../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CloudRain } from 'lucide-react';

const predictionData = [
  { time: 'Now', rain: 5 },
  { time: '+1h', rain: 25 },
  { time: '+2h', rain: 45 },
  { time: '+3h', rain: 80 }, // peak
  { time: '+4h', rain: 60 },
  { time: '+5h', rain: 30 },
  { time: '+6h', rain: 10 },
];

export const RainfallPrediction: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Rainfall Prediction</h2>
        <p className="text-slate-500 dark:text-slate-400">AI-forecasted precipitation levels</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <TimeCard title="Next 1 Hour" value="25mm" intensity="Moderate" bg="bg-blue-50 dark:bg-blue-900/20" />
        <TimeCard title="Next 6 Hours" value="80mm" intensity="Heavy" bg="bg-red-50 dark:bg-red-900/20" alert />
        <TimeCard title="Next 24 Hours" value="150mm" intensity="Extreme" bg="bg-red-50 dark:bg-red-900/20" alert />
      </div>

      <Card variant="solid" className="p-6">
        <h3 className="font-semibold text-lg mb-6 dark:text-white">Precipitation Timeline (Next 6 Hours)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={predictionData}>
              <defs>
                <linearGradient id="colorRainPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="time" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="rain" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRainPred)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card variant="solid" className="p-6 bg-danger/10 border-danger/20">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-danger/20 rounded-xl text-danger">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className="font-bold text-danger text-lg">Heavy Rainfall Alert</h3>
            <p className="text-danger/80 mt-1">
              Intensity expected to cross 80mm/h in the next 3 hours. Potential for localized flooding.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

const TimeCard = ({ title, value, intensity, bg, alert }: any) => (
  <Card variant="solid" className={`p-6 ${bg}`}>
    <h4 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h4>
    <div className="mt-2 flex items-end gap-3">
      <span className="text-3xl font-bold dark:text-white">{value}</span>
      {alert && <AlertTriangle size={20} className="text-danger mb-1" />}
    </div>
    <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white/50 dark:bg-black/20">
      <CloudRain size={14} /> {intensity}
    </div>
  </Card>
);
