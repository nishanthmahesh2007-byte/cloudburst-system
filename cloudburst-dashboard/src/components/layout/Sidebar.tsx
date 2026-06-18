import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, CloudRain, Zap, ShieldAlert, 
  Lightbulb, Bell, Map, Settings, Users 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/climate', label: 'Climate Monitoring', icon: CloudRain },
  { path: '/rainfall', label: 'Rainfall Prediction', icon: CloudRain },
  { path: '/thunderstorm', label: 'Thunderstorm', icon: Zap },
  { path: '/alerts', label: 'Alert System', icon: ShieldAlert },
  { path: '/tips', label: 'Tips & Precautions', icon: Lightbulb },
  { path: '/alarm', label: 'Alarm System', icon: Bell },
  { path: '/location', label: 'Location Monitoring', icon: Map },
];

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <motion.aside 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="w-64 h-screen fixed left-0 top-0 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-slate-800 flex flex-col z-30 pt-16"
    >
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
              isActive 
                ? "bg-primary/10 text-primary dark:text-primary-light" 
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}

        {user?.role === 'Admin' && (
          <>
            <div className="pt-4 pb-2 px-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Administration</p>
            </div>
            <NavLink
              to="/admin"
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                isActive 
                  ? "bg-primary/10 text-primary dark:text-primary-light" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              )}
            >
              <Users size={20} />
              Admin Dashboard
            </NavLink>
          </>
        )}
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <NavLink
          to="/profile"
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
            isActive 
              ? "bg-primary/10 text-primary dark:text-primary-light" 
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          )}
        >
          <Settings size={20} />
          Settings
        </NavLink>
      </div>
    </motion.aside>
  );
};
