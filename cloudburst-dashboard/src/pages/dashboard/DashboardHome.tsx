import React from 'react';
import { Card } from '../../components/ui/Card';
import { LiveLocationMap } from '../../components/ui/LiveLocationMap';
import { useAudioAlert } from '../../hooks/useAudioAlert';
import { 
  Thermometer, Droplets, CloudRain, Wind, 
  Gauge, Cloud, Sun, Activity, AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const mockWeatherData = [
  { time: '00:00', temp: 22, rain: 0, humidity: 65 },
  { time: '04:00', temp: 21, rain: 2, humidity: 70 },
  { time: '08:00', temp: 24, rain: 5, humidity: 75 },
  { time: '12:00', temp: 28, rain: 15, humidity: 85 },
  { time: '16:00', temp: 26, rain: 25, humidity: 90 },
  { time: '20:00', temp: 23, rain: 10, humidity: 80 },
];

const mockAlerts = [
  { id: 1, type: 'Cloudburst Warning', location: 'Karnataka, Mysuru Div, Mandya', time: 'Just now', severity: 'danger' },
  { id: 2, type: 'Heavy Rainfall', location: 'Mandya District', time: '1 hour ago', severity: 'warning' },
];

export const DashboardHome: React.FC = () => {
  const { playSiren, playVoice, stopAll } = useAudioAlert();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Live Weather Intelligence</h2>
          <p className="text-slate-500 dark:text-slate-400">Real-time data and predictions for your region</p>
        </div>
        <div className="flex gap-2 items-center">
          <button 
            onClick={() => playSiren()}
            className="px-3 py-1.5 bg-danger/10 text-danger hover:bg-danger text-sm font-medium rounded-lg border border-danger/20 transition-colors hover:text-white"
          >
            Test Siren
          </button>
          <button 
            onClick={() => playVoice('Emergency! Cloudburst warning in Karnataka, Mysuru Division, Mandya District.')}
            className="px-3 py-1.5 bg-warning/10 text-warning hover:bg-warning text-sm font-medium rounded-lg border border-warning/20 transition-colors hover:text-white"
          >
            Test Voice
          </button>
          <button 
            onClick={stopAll}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-medium rounded-lg transition-colors"
          >
            Stop Audio
          </button>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <span className="px-3 py-1.5 bg-safe/10 text-safe border border-safe/20 rounded-lg text-sm font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-safe animate-pulse" />
            Monitoring
          </span>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <WeatherCard icon={<Thermometer className="text-warning" />} label="Temperature" value="28°C" trend="+2°" />
        <WeatherCard icon={<Droplets className="text-cyan" />} label="Humidity" value="85%" trend="+5%" />
        <WeatherCard icon={<CloudRain className="text-primary" />} label="Rainfall" value="15mm/h" trend="+10mm" />
        <WeatherCard icon={<Wind className="text-slate-500" />} label="Wind Speed" value="24 km/h" trend="-2" />
        <WeatherCard icon={<Gauge className="text-purple-500" />} label="Pressure" value="1012 hPa" trend="stable" />
        <WeatherCard icon={<Cloud className="text-slate-400" />} label="Cloud Coverage" value="90%" trend="+20%" />
        <WeatherCard icon={<Sun className="text-warning" />} label="UV Index" value="3.2" trend="Moderate" />
        <WeatherCard icon={<Activity className="text-safe" />} label="Air Quality" value="45 AQI" trend="Good" />
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2" variant="solid">
          <h3 className="font-semibold text-lg mb-6 dark:text-white">Rainfall & Temperature Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={1}>
              <AreaChart data={mockWeatherData}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis yAxisId="left" stroke="#64748b" />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="temp" stroke="#eab308" fillOpacity={1} fill="url(#colorTemp)" />
                <Area yAxisId="right" type="monotone" dataKey="rain" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRain)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Predictions & Risk */}
        <div className="space-y-4">
          <RiskCard title="Cloudburst Risk" percentage={75} level="High" color="bg-danger" text="text-danger" />
          <RiskCard title="Flood Risk" percentage={45} level="Moderate" color="bg-warning" text="text-warning" />
          <RiskCard title="Landslide Risk" percentage={20} level="Low" color="bg-safe" text="text-safe" />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6" variant="solid">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg dark:text-white">Recent Alerts</h3>
            <button className="text-primary text-sm hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {mockAlerts.map(alert => {
              const styles = {
                danger: { container: 'border-danger/20 bg-danger/5', icon: 'bg-danger/10 text-danger', text: 'text-danger' },
                warning: { container: 'border-warning/20 bg-warning/5', icon: 'bg-warning/10 text-warning', text: 'text-warning' }
              }[alert.severity] || { container: 'border-slate-200 bg-slate-50', icon: 'bg-slate-100 text-slate-500', text: 'text-slate-700' };

              return (
                <div key={alert.id} className={`p-4 rounded-xl border ${styles.container} flex items-start gap-4`}>
                  <div className={`p-2 rounded-full ${styles.icon}`}>
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h4 className={`font-semibold ${styles.text}`}>{alert.type}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{alert.location} • {alert.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6" variant="solid">
          <h3 className="font-semibold text-lg mb-4 dark:text-white">Weather Summary</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Expect heavy rainfall in the next 4 hours. Wind speeds are increasing. 
            Citizens in low-lying areas are advised to stay indoors. 
            Cloudburst probability has increased by 15% since the last hour.
          </p>
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <h4 className="font-medium dark:text-white mb-2">Emergency Contacts</h4>
            <div className="flex gap-4">
              <div className="bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                <span className="block text-xs text-slate-500">NDRF</span>
                <span className="font-bold text-danger">1078</span>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                <span className="block text-xs text-slate-500">Ambulance</span>
                <span className="font-bold text-danger">108</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Live GPS Map Section */}
      <Card className="p-6" variant="solid">
        <div className="mb-6">
          <h3 className="font-semibold text-lg dark:text-white">Live GPS Monitoring</h3>
          <p className="text-sm text-slate-500">Real-time location tracking for precision alerts</p>
        </div>
        <LiveLocationMap />
      </Card>
    </div>
  );
};

const WeatherCard = ({ icon, label, value, trend }: any) => (
  <Card variant="solid" className="p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
    <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
      {icon}
    </div>
    <div>
      <p className="text-xs text-slate-500 font-medium">{label}</p>
      <h3 className="text-lg font-bold dark:text-white">{value}</h3>
      <span className="text-xs font-medium text-slate-400">{trend}</span>
    </div>
  </Card>
);

const RiskCard = ({ title, percentage, level, color, text }: any) => (
  <Card variant="solid" className="p-5 relative overflow-hidden">
    <div className="flex justify-between items-end mb-2 relative z-10">
      <div>
        <h4 className="font-medium text-slate-700 dark:text-slate-200">{title}</h4>
        <span className={`text-sm font-bold ${text}`}>{level} Risk ({percentage}%)</span>
      </div>
    </div>
    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative z-10">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${percentage}%` }} />
    </div>
    <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full ${color} opacity-5 blur-2xl z-0`} />
  </Card>
);
