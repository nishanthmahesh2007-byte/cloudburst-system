import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, Map as MapIcon, CloudRain, ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/Card';

export const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent dark:from-primary/5" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1594750809228-569d65851de9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-5 mix-blend-overlay" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary dark:text-primary-light mb-8 font-medium text-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Live Weather Intelligence
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-slate-800 dark:text-white">
              Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan">Cloudburst</span>
              <br /> Early Warning System
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Real-time monitoring, AI-powered predictions, and instant alerts to protect communities from extreme weather events.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="btn-outline text-lg px-8 py-4 w-full sm:w-auto">
                View Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-dark-card z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Enterprise-Grade Intelligence</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Comprehensive tools designed for citizens and disaster management authorities.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Shield size={32} className="text-primary" />}
              title="Real-time Alerts"
              description="Instant notifications for high rainfall, flood, and cloudburst risks in your area."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap size={32} className="text-warning" />}
              title="AI Predictions"
              description="Advanced machine learning models to forecast extreme weather events with high accuracy."
              delay={0.2}
            />
            <FeatureCard 
              icon={<MapIcon size={32} className="text-safe" />}
              title="Location Tracking"
              description="Interactive risk maps showing vulnerable districts and safe evacuation routes."
              delay={0.3}
            />
            <FeatureCard 
              icon={<CloudRain size={32} className="text-cyan" />}
              title="Climate Data"
              description="Detailed metrics on temperature, humidity, pressure, and historical rainfall patterns."
              delay={0.4}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) => (
  <Card variant="glass" className="p-8 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>
    <div className="w-16 h-16 mx-auto bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-white">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{description}</p>
  </Card>
);
