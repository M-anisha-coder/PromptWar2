import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TravelPlan } from '../types/travel';
import ItineraryCard from '../components/ItineraryCard';
import FoodCard from '../components/FoodCard';
import BudgetCard from '../components/BudgetCard';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Share2, Printer, Map as MapIcon, Compass, Utensils, Bookmark, Check } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Result() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedPlan = sessionStorage.getItem('lastPlan');
    if (savedPlan) {
      setPlan(JSON.parse(savedPlan));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleSaveTrip = async () => {
    if (!auth.currentUser || !plan) {
      alert('Please sign in to save your trip!');
      return;
    }

    setIsSaving(true);
    try {
      await addDoc(collection(db, 'plans'), {
        ...plan,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      console.error("Error saving plan:", error);
      alert('Failed to save trip. Check console for details.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!plan) return null;

  const totalDays = Math.max(1, plan.itinerary.length);

  return (
    <div className="h-[calc(100vh-4rem)] bg-sky-50 flex flex-col font-sans overflow-hidden">
      <main className="flex-1 flex gap-4 p-4 min-h-0">
        {/* Sidebar: Travel Details */}
        <aside className="w-80 bg-white rounded-3xl shadow-sm border border-sky-100 p-6 flex flex-col shrink-0 overflow-y-auto">
          <button 
            onClick={() => navigate('/')}
            className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-orange-500 transition-colors uppercase tracking-widest"
          >
            <ArrowLeft size={14} />
            Edit Journey
          </button>
          
          <h2 className="text-xl font-bold text-slate-800 mb-6">Trip Overview</h2>
          
          <div className="space-y-6 flex-1">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Destination</label>
               <div className="font-bold text-slate-800 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                 {plan.destination}
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Start</label>
                <div className="text-sm font-bold text-slate-700">{plan.startDate}</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">End</label>
                <div className="text-sm font-bold text-slate-700">{plan.endDate}</div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Travel Method</label>
              <div className="px-3 py-1.5 bg-orange-100 text-orange-600 border border-orange-200 rounded-xl text-xs font-bold inline-block">
                {plan.travelMethod}
              </div>
            </div>
            
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">Nearby Wonders</label>
              <div className="flex flex-wrap gap-2">
                {plan.nearbyAttractions.slice(0, 5).map((attr, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white border border-slate-100 rounded-full text-[10px] font-bold text-slate-500">
                    {attr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 mt-8">
            <button 
              onClick={handleSaveTrip}
              disabled={isSaving || isSaved}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                isSaved 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50'
              }`}
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
              ) : isSaved ? (
                <>
                  <Check size={18} />
                  Saved to Trips
                </>
              ) : (
                <>
                  <Bookmark size={18} />
                  Save Journey
                </>
              )}
            </button>
            <button className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-100 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
              <Share2 size={16} />
              Share Plan
            </button>
          </div>
        </aside>


        {/* Content Area */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
             {/* Itinerary Column */}
             <section className="bg-white rounded-3xl shadow-sm border border-sky-100 p-1 overflow-hidden flex flex-col">
                <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
                   <div className="flex items-center gap-2 mb-6">
                      <div className="w-2 h-6 bg-orange-500 rounded-full" />
                      <h2 className="text-lg font-bold text-slate-800 tracking-tight">Ultimate Itinerary</h2>
                   </div>
                   <div className="space-y-4">
                      {plan.itinerary.map((day, idx) => (
                        <div key={day.day}>
                          <ItineraryCard dayPlan={day} index={idx} />
                        </div>
                      ))}
                   </div>
                </div>
             </section>

             {/* Food Suggestions Column */}
             <section className="bg-white rounded-3xl shadow-sm border border-sky-100 p-5 flex flex-col overflow-hidden">
                <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                   <Utensils size={18} className="text-orange-500" />
                   Food & Cafe Picks
                </h2>
                <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                   {plan.foodSuggestions.map((food, idx) => (
                     <div key={idx}>
                       <FoodCard food={food} />
                     </div>
                   ))}
                </div>
             </section>
          </div>

          {/* Bottom Row */}
          <div className="h-48 grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
            <div className="md:col-span-2 bg-slate-200 rounded-3xl relative overflow-hidden border border-sky-100">
               <div className="absolute inset-0 bg-sky-100 flex items-center justify-center">
                  <div className="text-sky-400 text-sm font-medium flex items-center gap-2">
                    <MapIcon size={24} />
                    Map Preview for {plan.destination}
                  </div>
                  {/* Decorative Pins */}
                  <div className="absolute top-10 left-20 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
                  <div className="absolute bottom-16 right-32 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
               </div>
               <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-xl shadow-lg border border-sky-50 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-600 uppercase">Live Destination Insights</span>
               </div>
            </div>
            <BudgetCard dailyAmount={plan.dailyBudget} totalDays={totalDays} />
          </div>
        </div>
      </main>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
