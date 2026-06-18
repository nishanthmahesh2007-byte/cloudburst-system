import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Bell, Volume2, Power, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

export const AlarmSystem: React.FC = () => {
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [autoToggle, setAutoToggle] = useState(true);
  const [volume, setVolume] = useState(80);
  const [alarmType, setAlarmType] = useState('Siren');

  const toggleAlarm = () => {
    setAlarmEnabled(!alarmEnabled);
    if (!alarmEnabled) {
      toast.warning('Emergency Alarm Activated!', { theme: 'dark' });
    } else {
      toast.info('Alarm Deactivated');
    }
  };

  const testAlarm = () => {
    toast.error('Testing Emergency Siren...');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Emergency Alarm System</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage physical and digital sirens</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card variant="solid" className="p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {alarmEnabled && (
            <div className="absolute inset-0 bg-danger/20 animate-pulse pointer-events-none" />
          )}
          
          <div className="relative z-10 space-y-6 flex flex-col items-center">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center ${alarmEnabled ? 'bg-danger shadow-[0_0_50px_rgba(239,68,68,0.6)] animate-bounce' : 'bg-slate-200 dark:bg-slate-800'} transition-all duration-300`}>
              <Bell size={64} className={alarmEnabled ? 'text-white' : 'text-slate-400 dark:text-slate-600'} />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold dark:text-white mb-2">
                {alarmEnabled ? 'ALARM ACTIVE' : 'System Standby'}
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                {alarmEnabled ? 'Emergency sirens are currently sounding.' : 'All sirens are currently disabled.'}
              </p>
            </div>

            <Button 
              size="lg" 
              variant={alarmEnabled ? 'outline' : 'danger'} 
              className={`w-48 ${alarmEnabled ? 'border-danger text-danger hover:bg-danger/10' : ''}`}
              onClick={toggleAlarm}
            >
              <Power size={20} />
              {alarmEnabled ? 'Disable Alarm' : 'Enable Alarm'}
            </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card variant="solid" className="p-6">
            <h3 className="font-semibold text-lg mb-6 dark:text-white flex items-center gap-2">
              <Volume2 /> Alarm Configuration
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  <span>Siren Volume</span>
                  <span>{volume}%</span>
                </label>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={volume} 
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
                  Alarm Type
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Siren', 'Voice', 'Emergency Bell'].map(type => (
                    <button
                      key={type}
                      onClick={() => setAlarmType(type)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${alarmType === type ? 'bg-primary text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white">Auto Alarm Toggle</h4>
                  <p className="text-xs text-slate-500">Automatically sound sirens on Red alerts</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={autoToggle} onChange={() => setAutoToggle(!autoToggle)} />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-primary"></div>
                </label>
              </div>

              <Button variant="outline" className="w-full" onClick={testAlarm}>
                <AlertTriangle size={18} /> Test Alarm System
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
