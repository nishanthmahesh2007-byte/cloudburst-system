import React from 'react';
import { Card } from '../../components/ui/Card';
import { CloudRain, Zap, Waves, Mountain, Backpack, Navigation } from 'lucide-react';

const precautions = [
  {
    id: 'heavy-rain',
    icon: <CloudRain size={24} className="text-primary" />,
    title: 'Heavy Rain',
    tips: [
      'Stay indoors and avoid unnecessary travel.',
      'Keep away from low-lying areas and underpasses.',
      'Do not touch electrical wires or poles.',
      'Keep emergency lights and power banks charged.'
    ],
    color: 'bg-primary/10'
  },
  {
    id: 'cloudburst',
    icon: <CloudRain size={24} className="text-danger" />,
    title: 'Cloudburst Warning',
    tips: [
      'Move to higher ground immediately.',
      'Do not attempt to cross flowing streams or rivers.',
      'Listen to local emergency alerts via radio or app.',
      'Evacuate if instructed by local authorities.'
    ],
    color: 'bg-danger/10'
  },
  {
    id: 'flood',
    icon: <Waves size={24} className="text-blue-500" />,
    title: 'Flood Response',
    tips: [
      'Turn off main power switches and gas valves.',
      'Move essential items to upper floors.',
      'Do not walk or drive through flood waters (6 inches of moving water can knock you down).',
      'Use a stick to check ground firmness before walking.'
    ],
    color: 'bg-blue-500/10'
  },
  {
    id: 'lightning',
    icon: <Zap size={24} className="text-warning" />,
    title: 'Lightning Safety',
    tips: [
      'Seek shelter in a substantial building or hard-topped vehicle.',
      'Avoid open spaces, isolated trees, and metal objects.',
      'Unplug electronic equipment during storms.',
      'Wait 30 minutes after the last thunder before going outside.'
    ],
    color: 'bg-warning/10'
  },
  {
    id: 'landslide',
    icon: <Mountain size={24} className="text-amber-700" />,
    title: 'Landslide Precautions',
    tips: [
      'Stay alert and awake during severe storms.',
      'Listen for unusual sounds like trees cracking or boulders knocking.',
      'Move away from the path of a landslide or debris flow quickly.',
      'Avoid river valleys and low-lying areas.'
    ],
    color: 'bg-amber-700/10'
  },
  {
    id: 'kit',
    icon: <Backpack size={24} className="text-safe" />,
    title: 'Emergency Kit Contents',
    tips: [
      'Water (one gallon per person per day).',
      'Non-perishable food for at least 3 days.',
      'Battery-powered radio, flashlight, and extra batteries.',
      'First aid kit and essential medications.',
      'Important documents in a waterproof container.'
    ],
    color: 'bg-safe/10'
  }
];

export const TipsPrecautions: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Tips & Precautions</h2>
        <p className="text-slate-500 dark:text-slate-400">Safety instructions and emergency preparedness</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {precautions.map(item => (
          <Card key={item.id} variant="solid" className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold dark:text-white">{item.title}</h3>
            </div>
            <ul className="space-y-3 flex-1">
              {item.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="text-primary mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      
      <Card variant="solid" className="p-8 bg-gradient-to-r from-primary to-cyan text-white border-none mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <Navigation /> Know Your Evacuation Route
            </h3>
            <p className="opacity-90 max-w-xl">
              Familiarize yourself with local evacuation routes and higher grounds in your area before an emergency strikes.
            </p>
          </div>
          <button className="px-6 py-3 bg-white text-primary font-bold rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap shadow-lg">
            View Evacuation Map
          </button>
        </div>
      </Card>
    </div>
  );
};
