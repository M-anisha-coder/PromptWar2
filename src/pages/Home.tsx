import { useNavigate } from 'react-router-dom';
import TravelForm from '../components/TravelForm';
import { TravelFormData } from '../types/travel';
import { useState } from 'react';
import { generateTravelPlan } from '../services/geminiService';
import { motion } from 'motion/react';
import { Globe, Map, Zap } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async (data: TravelFormData) => {
    setIsLoading(true);
    try {
      const plan = await generateTravelPlan(data);
      // Store in session storage or state management to retrieve on result page
      sessionStorage.setItem('lastPlan', JSON.stringify(plan));
      navigate('/result');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full pt-20 pb-32 px-6 md:px-12 flex flex-col items-center text-center overflow-hidden relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-100/30 rounded-[100%] blur-[120px] -z-10" />
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-orange-500 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-sky-100 shadow-sm">
            <Zap size={14} />
            AI-Powered Travel
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-6 leading-[1.1] tracking-tight">
            Plan your next <span className="text-orange-500">odyssey</span> with AI.
          </h1>
          <p className="text-lg text-slate-500 mb-12 max-w-xl mx-auto">
             Get a personalized, day-by-day itinerary tailored to your style and budget in seconds.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.2 }}
           className="w-full flex justify-center"
        >
          <TravelForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </motion.div>
      </section>

      {/* Features */}
      <section className="w-full max-w-7xl px-6 md:px-12 py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center text-orange-500 mb-6 border border-sky-100">
            <Globe size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Global Destination</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Planning for anywhere in the world. Our AI knows the best hidden gems and tourist favorites.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center text-teal-500 mb-6 border border-sky-100">
            <Map size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Custom Itineraries</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Not just lists. Get structured day-by-day plans with logical routes and timing suggestions.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center text-indigo-500 mb-6 border border-sky-100">
            <Zap size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Instant Recommendations</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
             Find the best cafes and restaurants with real traveller ratings curated specifically for you.
          </p>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="w-full max-w-7xl px-6 md:px-12 py-24 border-t border-sky-100">
         <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">Featured Destinations</h2>
              <p className="text-slate-500 tracking-tight">Try these popular choices with mock data</p>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Tokyo', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=600', color: 'orange' },
              { name: 'Paris', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600', color: 'teal' },
              { name: 'Bali', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600', color: 'indigo' }
            ].map((city, idx) => (
              <motion.div 
                key={city.name}
                whileHover={{ y: -10 }}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all border border-sky-50"
                onClick={() => handleFormSubmit({
                  destination: city.name,
                  startDate: '2024-10-01',
                  endDate: '2024-10-03',
                  travelMethod: 'Flight',
                  budget: 'Moderate'
                })}
              >
                <div className="h-64 relative overflow-hidden">
                  <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white text-2xl font-black tracking-tight">{city.name}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 Days Trip</span>
                     <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  </div>
                </div>
              </motion.div>
            ))}
         </div>
      </section>
    </div>
  );
}
