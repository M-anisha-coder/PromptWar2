import { FoodSuggestion } from '../types/travel';
import { Star, ExternalLink, Utensils, Coffee, Store } from 'lucide-react';

interface FoodCardProps {
  food: FoodSuggestion;
}

export default function FoodCard({ food }: FoodCardProps) {
  return (
    <div className="flex gap-3 p-2 bg-slate-50 rounded-2xl items-center border border-transparent hover:border-sky-100 transition-all">
      <div className="w-16 h-16 bg-slate-200 rounded-xl flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
        {food.type === 'Cafe' ? <Coffee size={20} /> : <Utensils size={20} />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-slate-800 truncate">{food.name}</h4>
        <div className="flex items-center gap-1 text-xs text-orange-500">
          <span>{Array(Math.floor(food.rating)).fill('★').join('')}</span>
          <span className="text-slate-400 ml-1">({food.rating})</span>
        </div>
      </div>
      <a
        href={food.googleMapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg text-xs font-bold transition-colors"
      >
        Maps
      </a>
    </div>
  );
}
