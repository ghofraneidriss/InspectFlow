import React from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Bell } from 'lucide-react';

const pageTitles = {
  '/dashboard': 'Tableau de bord',
  '/my-quotes': 'Mes devis',
  '/new-quote': 'Nouvelle demande',
  '/profile': 'Mon profil',
};

const TopBar = () => {
  const location = useLocation();
  const { user } = useApp();

  const rawPath = location.pathname;
  // For /quote/:id, show a custom title
  const isQuoteDetail = rawPath.startsWith('/quote/');
  const title = isQuoteDetail
    ? `Détail du devis — ${rawPath.split('/quote/')[1]}`
    : pageTitles[rawPath] || 'InspectFlow';

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 flex-shrink-0 z-20 shadow-sm">
      {/* Page Title */}
      <div>
        <h2 className="text-base font-bold text-slate-900 leading-tight">{title}</h2>
        <p className="text-[11px] text-slate-400 font-medium">
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 border border-white" />
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5 cursor-default">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
            {user?.contact || 'TS'}
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-800 leading-tight">{user?.name || 'TechVision SARL'}</p>
            <p className="text-[10px] text-slate-400 font-medium">{user?.email || 'contact@techvision.com'}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
