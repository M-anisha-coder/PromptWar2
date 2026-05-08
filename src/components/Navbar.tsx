import { Compass, LogOut, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth, signInWithGoogle, logout } from '../lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-sky-100 h-16 flex items-center justify-between px-8 shrink-0" aria-label="Main navigation">
      <Link to="/" className="flex items-center gap-2" aria-label="RoamAI home">
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold" aria-hidden="true">
          <Compass size={18} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800">Roam<span className="text-orange-500">AI</span></span>
      </Link>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
        <Link to="/" className="hover:text-orange-500 transition-colors">Planner</Link>
        <Link to="/explore" className="hover:text-orange-500 transition-colors">Explore</Link>
        {user && <Link to="/saved" className="hover:text-orange-500 transition-colors">Saved Trips</Link>}
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" aria-label={`Logged in as ${user.displayName}`}>
              {user.photoURL ? (
                <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full border-2 border-orange-100 shadow-sm" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 border-2 border-orange-50 shadow-sm" aria-hidden="true">
                  <User size={16} />
                </div>
              )}
              <span className="hidden lg:block text-sm font-bold text-slate-700">{user.displayName?.split(' ')[0]}</span>
            </div>
            <button 
              onClick={() => logout()}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              title="Logout"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => signInWithGoogle()}
            className="bg-orange-500 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100"
            aria-label="Sign in with Google"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
