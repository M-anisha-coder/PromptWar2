import { Plane, Calendar, MapPin, DollarSign, Send } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { TravelFormData } from '../types/travel';

interface TravelFormProps {
  onSubmit: (data: TravelFormData) => void;
  isLoading: boolean;
}

export default function TravelForm({ onSubmit, isLoading }: TravelFormProps) {
  const [formData, setFormData] = useState<TravelFormData>({
    destination: '',
    startDate: '',
    endDate: '',
    travelMethod: 'Flight',
    budget: 'Moderate'
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-sky-100 max-w-2xl w-full" aria-labelledby="form-title">
      <h2 id="form-title" className="text-lg font-bold text-slate-800 mb-4 md:hidden">Trip Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-full">
          <label htmlFor="destination" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Destination</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-slate-400" size={18} aria-hidden="true" />
            <input
              id="destination"
              type="text"
              placeholder="e.g. Tokyo, Japan"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-300"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              required
              aria-required="true"
            />
          </div>
        </div>

        <div>
          <label htmlFor="startDate" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-slate-400" size={18} aria-hidden="true" />
            <input
              id="startDate"
              type="date"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
              aria-required="true"
            />
          </div>
        </div>

        <div>
          <label htmlFor="endDate" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">End Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-slate-400" size={18} aria-hidden="true" />
            <input
              id="endDate"
              type="date"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
              aria-required="true"
            />
          </div>
        </div>

        <div>
          <label htmlFor="travelMethod" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Travel Method</label>
          <div className="relative">
            <Plane className="absolute left-3 top-3 text-slate-400" size={18} aria-hidden="true" />
            <select
              id="travelMethod"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none appearance-none transition-all"
              value={formData.travelMethod}
              onChange={(e) => setFormData({ ...formData, travelMethod: e.target.value })}
              aria-label="Select travel method"
            >
              <option>Flight</option>
              <option>Train</option>
              <option>Bus</option>
              <option>Car</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="budget" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Budget Level</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-3 text-slate-400" size={18} aria-hidden="true" />
            <select
              id="budget"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none appearance-none transition-all"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              aria-label="Select budget level"
            >
              <option>Budget</option>
              <option>Moderate</option>
              <option>Luxury</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-2 mt-8 disabled:bg-slate-300"
        aria-busy={isLoading}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send size={18} />
            Generate My Plan
          </>
        )}
      </button>
    </form>
  );
}
