import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Moon, Sun, Bell, User as UserIcon, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/70 dark:bg-dark-card/70 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-cyan rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <CloudIcon />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan">
          Cloudburst AI
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {user ? (
          <>
            <div className="relative">
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative text-slate-600 dark:text-slate-300"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1.5 w-2 h-2 bg-danger rounded-full animate-ping" />
                <span className="absolute top-1 right-1.5 w-2 h-2 bg-danger rounded-full" />
              </button>
              
              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 dark:text-white">Notifications</h3>
                    <span className="text-xs bg-danger/10 text-danger px-2 py-0.5 rounded-full font-bold">1 New</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    <div className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer border-l-2 border-danger bg-danger/5">
                      <p className="text-sm font-semibold text-danger">Cloudburst Warning</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Karnataka, Mysuru Division, Mandya District. Seek higher ground immediately.</p>
                      <p className="text-xs text-slate-400 mt-2">Just now</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer border-l-2 border-warning">
                      <p className="text-sm font-semibold text-warning">Heavy Rainfall Expected</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">High probability of precipitation in the next 2 hours.</p>
                      <p className="text-xs text-slate-400 mt-2">1 hour ago</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 text-center">
                    <button className="text-primary text-sm font-medium hover:underline">View All Alerts</button>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{user.name}</span>
                <span className="text-xs text-slate-500">{user.role}</span>
              </div>
              <div className="group relative">
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer">
                  <UserIcon size={20} />
                </div>
                <div className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <UserIcon size={16} /> Profile
                  </Link>
                  <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-danger hover:bg-slate-100 dark:hover:bg-slate-800">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-1.5 rounded-lg">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const CloudIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19a4.5 4.5 0 0 0 0-9 4.5 4.5 0 0 0-4.5-4.5c-2.3 0-4.3 1.6-4.8 3.8A4.5 4.5 0 0 0 3.5 14.5 4.5 4.5 0 0 0 8 19" />
    <path d="M12 12v9" />
    <path d="m8 17 4 4 4-4" />
  </svg>
);
