import React from 'react';
import { Card } from '../../components/ui/Card';
import { Users, ShieldAlert, Activity, Database, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockUsers = [
  { id: 1, name: 'John Doe', role: 'Citizen', loc: 'North District', status: 'Active' },
  { id: 2, name: 'Sarah Smith', role: 'Disaster Mgt.', loc: 'HQ', status: 'Active' },
  { id: 3, name: 'Mike Johnson', role: 'Citizen', loc: 'East Valley', status: 'Inactive' },
];

const alertStats = [
  { name: 'Mon', alerts: 4 },
  { name: 'Tue', alerts: 7 },
  { name: 'Wed', alerts: 2 },
  { name: 'Thu', alerts: 9 },
  { name: 'Fri', alerts: 3 },
  { name: 'Sat', alerts: 5 },
  { name: 'Sun', alerts: 1 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Admin Dashboard</h2>
        <p className="text-slate-500 dark:text-slate-400">System management and statistics</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Users className="text-blue-500" />} title="Total Users" value="1,245" />
        <StatCard icon={<ShieldAlert className="text-danger" />} title="Active Alerts" value="3" />
        <StatCard icon={<Activity className="text-warning" />} title="Predictions Made" value="15.2k" />
        <StatCard icon={<Database className="text-safe" />} title="Sensor Status" value="98% Online" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card variant="solid" className="p-6 lg:col-span-2">
          <h3 className="font-semibold text-lg mb-6 dark:text-white">Alert Frequency (Last 7 Days)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={1}>
              <BarChart data={alertStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="alerts" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="solid" className="p-6">
          <h3 className="font-semibold text-lg mb-4 dark:text-white">Quick Actions</h3>
          <div className="space-y-3">
            <ActionBtn title="Manage Locations" desc="Add or remove monitored zones" />
            <ActionBtn title="System Reports" desc="Download daily analytical reports" />
            <ActionBtn title="Broadcast Message" desc="Send manual alerts to all users" />
            <ActionBtn title="Sensor Calibration" desc="Adjust threshold limits" />
          </div>
        </Card>
      </div>

      <Card variant="solid" className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-lg dark:text-white">Recent Users</h3>
          <button className="text-primary text-sm hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
            <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <th className="px-6 py-3 rounded-l-lg">Name</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3 text-center">Status</th>
                <th className="px-6 py-3 rounded-r-lg text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map(user => (
                <tr key={user.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-6 py-4 font-medium dark:text-white">{user.name}</td>
                  <td className="px-6 py-4">{user.role}</td>
                  <td className="px-6 py-4">{user.loc}</td>
                  <td className="px-6 py-4 text-center">
                    {user.status === 'Active' 
                      ? <span className="inline-flex items-center gap-1 text-safe bg-safe/10 px-2 py-1 rounded-full text-xs font-bold"><CheckCircle size={14} /> Active</span>
                      : <span className="inline-flex items-center gap-1 text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full text-xs font-bold"><XCircle size={14} /> Inactive</span>
                    }
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const StatCard = ({ icon, title, value }: any) => (
  <Card variant="solid" className="p-5 flex items-center gap-4">
    <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
      {icon}
    </div>
    <div>
      <p className="text-xs text-slate-500 font-medium">{title}</p>
      <h3 className="text-xl font-bold dark:text-white">{value}</h3>
    </div>
  </Card>
);

const ActionBtn = ({ title, desc }: any) => (
  <button className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary transition-colors bg-white dark:bg-dark-card group">
    <h4 className="font-semibold text-slate-800 dark:text-white group-hover:text-primary transition-colors">{title}</h4>
    <p className="text-xs text-slate-500 mt-1">{desc}</p>
  </button>
);
