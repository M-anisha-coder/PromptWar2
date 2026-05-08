import { DayPlan } from '../types/travel';
import { motion } from 'motion/react';
import { MapPin, Sun, SunDim, Moon } from 'lucide-react';

interface ItineraryCardProps {
  dayPlan: DayPlan;
  index: number;
}

export default function ItineraryCard({ dayPlan, index }: ItineraryCardProps) {
  const getTimeIcon = (time: string) => {
    switch (time) {
      case 'Morning': return <Sun size={18} className="text-orange-400" />;
      case 'Afternoon': return <SunDim size={18} className="text-amber-500" />;
      case 'Evening': return <Moon size={18} className="text-indigo-400" />;
      default: return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-3xl p-5 border border-sky-100 shadow-sm flex flex-col min-h-0"
      id={`day-${dayPlan.day}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">Day {dayPlan.day}: Daily Exploration</h2>
        <span className="px-3 py-1 bg-teal-100 text-teal-600 rounded-full text-xs font-bold uppercase">Ready</span>
      </div>

      <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {dayPlan.activities.map((activity, idx) => {
          let colorClass = "border-orange-400 bg-orange-50";
          let textColor = "text-orange-600";
          if (activity.time === 'Afternoon') {
             colorClass = "border-teal-400 bg-teal-50";
             textColor = "text-teal-600";
          } else if (activity.time === 'Evening') {
             colorClass = "border-indigo-400 bg-indigo-50";
             textColor = "text-indigo-600";
          }

          return (
            <div key={idx} className={`flex gap-4 p-3 rounded-2xl border-l-4 ${colorClass}`}>
              <div className={`text-sm font-bold ${textColor} w-12 shrink-0 capitalize`}>{activity.time === 'Morning' ? '09:00' : activity.time === 'Afternoon' ? '13:00' : '18:00'}</div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">{activity.description}</h4>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                  <MapPin size={10} />
                  <span>{activity.location}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
