import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, FileText, User, Plus } from 'lucide-react';
import { clsx } from 'clsx';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const isActive = (path) => {
    if (path === '/dashboard') {
      return currentPath === '/dashboard';
    }
    return currentPath.startsWith(path);
  };

  return (
    <div className="relative bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe pt-2 px-6 shadow-lg z-40">
      <div className="flex items-center justify-between h-14 max-w-md mx-auto relative">
        {/* Accueil */}
        <button
          onClick={() => navigate('/dashboard')}
          className={clsx(
            "flex flex-col items-center justify-center flex-1 transition-colors duration-200 cursor-pointer",
            isActive('/dashboard') ? "text-primary font-semibold" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Home size={22} className="mb-0.5" />
          <span className="text-[10px] tracking-wide">Accueil</span>
        </button>

        {/* Mes Devis */}
        <button
          onClick={() => navigate('/my-quotes')}
          className={clsx(
            "flex flex-col items-center justify-center flex-1 transition-colors duration-200 cursor-pointer",
            isActive('/my-quotes') || isActive('/quote') ? "text-primary font-semibold" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <FileText size={22} className="mb-0.5" />
          <span className="text-[10px] tracking-wide">Mes devis</span>
        </button>

        {/* Floating Action Button for Nouvelle Demande */}
        <div className="flex-1 flex justify-center relative -mt-6">
          <button
            onClick={() => navigate('/new-quote')}
            className={clsx(
              "w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/30 hover:bg-primary-hover active:scale-95 transition-all duration-200 border-4 border-white cursor-pointer",
              isActive('/new-quote') && "bg-blue-700 shadow-blue-700/40 scale-105"
            )}
            title="Nouvelle demande"
          >
            <Plus size={28} strokeWidth={2.5} />
          </button>
        </div>

        {/* Space Placeholder for centering */}
        <div className="w-12 pointer-events-none"></div>

        {/* Profil */}
        <button
          onClick={() => navigate('/profile')}
          className={clsx(
            "flex flex-col items-center justify-center flex-1 transition-colors duration-200 cursor-pointer",
            isActive('/profile') ? "text-primary font-semibold" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <User size={22} className="mb-0.5" />
          <span className="text-[10px] tracking-wide">Profil</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;
