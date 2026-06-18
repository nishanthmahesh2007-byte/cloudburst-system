import React from 'react';
import { Card } from '../../components/ui/Card';
import { ShieldAlert, MapPin, Clock } from 'lucide-react';

const mockAlerts = [
  { id: 1, type: 'Cloudburst Warning', severity: 'red', desc: 'Probability of 100mm rain in next 1 hour.', loc: 'North District', time: '10 mins ago', status: 'Active' },
  { id: 2, type: 'Flood Warning', severity: 'orange', desc: 'River levels rising above danger mark.', loc: 'East Valley', time: '30 mins ago', status: 'Active' },
  { id: 3, type: 'High Rainfall', severity: 'yellow', desc: 'Continuous rainfall expected for 24 hours.', loc: 'City Center', time: '2 hours ago', status: 'Active' },
];

export const AlertSystem: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Active Alerts</h2>
          <p className="text-slate-500 dark:text-slate-400">Emergency notifications and warnings</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-danger/10 text-danger border border-danger/20 rounded-full text-sm font-medium animate-pulse">
            3 Active Alerts
          </span>
        </div>
      </div>

      <div className="grid gap-4">
        {mockAlerts.map(alert => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
};

const AlertCard = ({ alert }: { alert: any }) => {
  const colors = {
    red: 'bg-danger/10 border-danger/20 text-danger',
    orange: 'bg-orange-500/10 border-orange-500/20 text-orange-500',
    yellow: 'bg-warning/10 border-warning/20 text-warning',
  }[alert.severity as 'red' | 'orange' | 'yellow'];

  const iconColors = {
    red: 'bg-danger/20 text-danger',
    orange: 'bg-orange-500/20 text-orange-500',
    yellow: 'bg-warning/20 text-warning',
  }[alert.severity as 'red' | 'orange' | 'yellow'];

  return (
    <Card variant="solid" className={`p-6 border ${colors}`}>
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className={`p-4 rounded-2xl ${iconColors} shrink-0`}>
          <ShieldAlert size={32} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-xl font-bold">{alert.type}</h3>
            <span className="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-white/50 dark:bg-black/20">
              Priority: {alert.severity}
            </span>
          </div>
          <p className="opacity-90 font-medium mb-3">{alert.desc}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm opacity-80">
            <span className="flex items-center gap-1.5"><MapPin size={16} /> {alert.loc}</span>
            <span className="flex items-center gap-1.5"><Clock size={16} /> {alert.time}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
