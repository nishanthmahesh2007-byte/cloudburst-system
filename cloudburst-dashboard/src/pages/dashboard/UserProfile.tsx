import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { User, Mail, Phone, MapPin, Moon, Sun, Bell, Globe } from 'lucide-react';
import { toast } from 'react-toastify';

export const UserProfile: React.FC = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Profile updated successfully');
  };

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Profile Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage your account preferences</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card variant="solid" className="p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-cyan rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
              {user.name.charAt(0)}
            </div>
            <h3 className="text-xl font-bold dark:text-white">{user.name}</h3>
            <p className="text-sm text-slate-500 mb-2">{user.email}</p>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
              {user.role}
            </span>
          </Card>

          <Card variant="solid" className="p-6 space-y-4">
            <h4 className="font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">Preferences</h4>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />} Theme
              </div>
              <button 
                onClick={toggleTheme}
                className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs font-medium"
              >
                Toggle
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Bell size={16} /> Notifications
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Globe size={16} /> Language
              </div>
              <select className="bg-transparent text-sm border-none focus:ring-0 cursor-pointer dark:text-white">
                <option>English</option>
                <option>Hindi</option>
              </select>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card variant="solid" className="p-6">
            <h3 className="text-lg font-bold mb-6 dark:text-white">Edit Profile</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" defaultValue={user.name} icon={<User size={18} />} />
                <Input label="Email Address" defaultValue={user.email} icon={<Mail size={18} />} disabled />
                <Input label="Phone Number" defaultValue={user.phone || ''} icon={<Phone size={18} />} />
                <Input label="Location" defaultValue={user.location || ''} icon={<MapPin size={18} />} />
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 mt-6">
                <h4 className="text-md font-bold mb-4 dark:text-white">Change Password</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Current Password" type="password" />
                  <Input label="New Password" type="password" />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
