import React from 'react';
import { Card } from '../../components/ui/Card';
import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, Tooltip } from 'recharts';

const gaugeData = [
  { name: 'Temperature', value: 35, fill: '#ef4444' }, // red
  { name: 'Humidity', value: 80, fill: '#3b82f6' }, // blue
  { name: 'Pressure', value: 60, fill: '#8b5cf6' }, // purple
];

export const ClimateMonitoring: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Climate Monitoring</h2>
        <p className="text-slate-500 dark:text-slate-400">Detailed atmospheric parameters</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card variant="solid" className="p-6">
          <h3 className="font-semibold text-lg mb-6 dark:text-white">Core Metrics Overview</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="100%" barSize={20} data={gaugeData}>
                <RadialBar
                  label={{ position: 'insideStart', fill: '#fff' }}
                  background
                  dataKey="value"
                />
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ right: 0 }} />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="solid" className="p-6">
          <h3 className="font-semibold text-lg mb-6 dark:text-white">Secondary Parameters</h3>
          <div className="space-y-6">
            <ProgressBar label="Wind Speed (km/h)" value={45} max={100} color="bg-cyan" />
            <ProgressBar label="Rainfall (mm/h)" value={20} max={100} color="bg-primary" />
            <ProgressBar label="Heat Index (°C)" value={38} max={50} color="bg-danger" />
            <ProgressBar label="Visibility (km)" value={2} max={20} color="bg-warning" />
            <ProgressBar label="Cloud Density (%)" value={95} max={100} color="bg-slate-500" />
          </div>
        </Card>
      </div>
    </div>
  );
};

const ProgressBar = ({ label, value, max, color }: any) => {
  const percentage = (value / max) * 100;
  return (
    <div>
      <div className="flex justify-between items-end mb-1">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className="text-sm font-bold dark:text-white">{value} / {max}</span>
      </div>
      <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
