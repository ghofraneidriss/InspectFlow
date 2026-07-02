import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useLayout } from '../../context/LayoutContext';
import { Home, FileText, Plus, User, Shield, LogOut, Smartphone } from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();
  const { switchToMobile } = useLayout();

  const currentPath = location.pathname;

  const isActive = (path) => {
    if (path === '/dashboard') return currentPath === '/dashboard';
    return currentPath.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/splash');
  };

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Accueil' },
    { path: '/my-quotes', icon: FileText, label: 'Mes devis' },
    { path: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm select-none flex-shrink-0">
      {/* Brand Header */}
      <div className="px-6 py-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Shield size={22} className="text-white" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 leading-tight tracking-tight">
              InspectFlow
            </h1>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Portail Client
            </p>
          </div>
        </div>
      </div>

      {/* User Info Pill */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-3 py-2.5 border border-slate-100">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">
            {user?.contact || 'TS'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">{user?.name || 'TechVision SARL'}</p>
            <p className="text-[10px] text-slate-400 font-medium truncate">{user?.role || 'Responsable'}</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 ring-2 ring-green-100 flex-shrink-0 ml-auto animate-pulse" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">Navigation</p>

        {navItems.map(({ path, icon: Icon, label }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer group text-left',
              isActive(path) || (path === '/my-quotes' && (currentPath.startsWith('/my-quotes') || currentPath.startsWith('/quote')))
                ? 'bg-primary text-white shadow-md shadow-blue-500/20'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            )}
          >
            <Icon
              size={18}
              className={clsx(
                'flex-shrink-0 transition-transform group-hover:scale-110',
                isActive(path) ? 'text-white' : 'text-slate-400 group-hover:text-primary'
              )}
            />
            {label}
          </button>
        ))}

        {/* CTA — New Quote */}
        <div className="mt-4">
          <button
            onClick={() => navigate('/new-quote')}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer border-2',
              isActive('/new-quote')
                ? 'bg-blue-50 border-primary text-primary shadow-inner'
                : 'border-dashed border-slate-200 text-slate-500 hover:border-primary hover:text-primary hover:bg-blue-50/50'
            )}
          >
            <div className={clsx(
              'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0',
              isActive('/new-quote') ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-primary group-hover:text-white'
            )}>
              <Plus size={13} strokeWidth={3} />
            </div>
            Nouvelle demande
          </button>
        </div>
      </nav>

      {/* Footer: Switch to Mobile + Logout */}
      <div className="px-3 py-4 border-t border-slate-100 flex flex-col gap-1">
        {/* Switch to Mobile View */}
        <button
          onClick={switchToMobile}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 cursor-pointer group mb-1"
        >
          <Smartphone size={18} className="text-slate-400 group-hover:text-blue-500 flex-shrink-0" />
          Vue Mobile
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 cursor-pointer group"
        >
          <LogOut size={18} className="text-slate-400 group-hover:text-red-500 flex-shrink-0" />
          Se déconnecter
        </button>
        <p className="text-[9px] text-slate-300 text-center mt-3 font-medium">
          InspectFlow v1.0 · © 2026
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
