import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { MapPin, Calendar, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

interface SavedPlan {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
}

export default function SavedTrips() {
  const [plans, setPlans] = useState<SavedPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'plans'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const plansData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as SavedPlan[];
      setPlans(plansData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm('Are you sure you want to delete this trip?')) {
      try {
        await deleteDoc(doc(db, 'plans', id));
      } catch (error) {
        console.error("Error deleting plan:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" aria-label="Loading your trips"></div>
      </div>
    );
  }

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-8 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800">Your Saved Journeys</h1>
        <p className="text-slate-500 mt-2">Relive your past adventures and planned escapes.</p>
      </header>

      {plans.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <MapPin className="text-slate-300" size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-700">No saved trips yet</h2>
          <p className="text-slate-500 mt-2 mb-8">Start planning your next adventure today!</p>
          <Link to="/" className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          <AnimatePresence mode="popLayout">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                role="listitem"
              >
                <div className="bg-white rounded-3xl p-6 border border-sky-50 shadow-sm hover:shadow-md transition-all group relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-500">
                      <MapPin size={24} />
                    </div>
                    <button 
                      onClick={(e) => handleDelete(plan.id, e)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      aria-label={`Delete trip to ${plan.destination}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2 truncate">{plan.destination}</h3>
                  
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                    <Calendar size={14} />
                    <span>{plan.startDate} - {plan.endDate}</span>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{plan.budget} Trip</span>
                    <button 
                      className="flex items-center gap-2 text-orange-500 font-bold transition-all group-hover:gap-3"
                      aria-label={`View details for ${plan.destination}`}
                    >
                      Details
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}
