import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Building, Settings, Bell, HelpCircle, Info, ChevronRight, LogOut, Mail, Phone, Shield } from 'lucide-react';

const menuItems = [
  { label: 'Informations entreprise', icon: Building, desc: 'Modifier vos données entreprise' },
  { label: 'Mes préférences', icon: Settings, desc: 'Paramètres de l\'application' },
  { label: 'Notifications', icon: Bell, desc: 'Gérer les alertes et rappels' },
  { label: 'Aide & support', icon: HelpCircle, desc: 'Centre d\'aide et contact' },
  { label: 'À propos', icon: Info, desc: 'Version et informations légales' },
];

const WebProfile = () => {
  const navigate = useNavigate();
  const { user, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate('/splash');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Mon profil</h1>
        <p className="text-slate-500 text-sm mt-1">Gérez vos informations personnelles et préférences.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* ── Left: Profile Card ── */}
        <div className="col-span-1 flex flex-col gap-5">
          {/* Avatar & Info */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col items-center text-center">
            {/* Avatar */}
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-extrabold text-white text-3xl shadow-xl shadow-blue-500/25 border-4 border-white">
                {user?.contact || 'TS'}
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-green-500 border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              </div>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900">{user?.name || 'TechVision SARL'}</h2>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">{user?.role || 'Responsable'}</span>

            <div className="w-full border-t border-slate-100 mt-4 pt-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold">Email</p>
                  <p className="text-xs font-bold text-slate-700 truncate max-w-[150px]">{user?.email || 'contact@techvision.com'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold">Téléphone</p>
                  <p className="text-xs font-bold text-slate-700">{user?.phone || '+33 6 12 34 56 78'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Badge */}
          <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 rounded-2xl p-5 text-white relative overflow-hidden">
            <div className="absolute top-[-15px] right-[-15px] w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
            <div className="relative z-10 flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
                <Shield size={18} className="text-white" strokeWidth={2} />
              </div>
              <span className="font-extrabold text-sm">InspectFlow</span>
            </div>
            <p className="text-blue-200 text-xs leading-relaxed">Plateforme certifiée de gestion d'inspections et de devis professionnels.</p>
            <p className="text-blue-400/60 text-[10px] mt-3">Version 1.0.0 · © 2026</p>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full py-3.5 rounded-2xl border-2 border-red-100 text-red-500 font-bold text-sm bg-red-50 hover:bg-red-100 hover:border-red-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut size={16} />
            Se déconnecter
          </button>
        </div>

        {/* ── Right: Menu ── */}
        <div className="col-span-2 flex flex-col gap-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">Paramètres du compte</h3>
            </div>
            <div className="divide-y divide-slate-50">
              {menuItems.map(({ label, icon: Icon, desc }) => (
                <button
                  key={label}
                  onClick={() => alert(`Fonctionnalité de démonstration : ${label}`)}
                  className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors cursor-pointer group text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 shadow-inner group-hover:border-primary/20 group-hover:bg-blue-50 group-hover:text-primary transition-all">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{label}</p>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Account Verification Badge */}
          <div className="bg-green-50 rounded-2xl border border-green-100 p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <Shield size={22} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-green-800">Compte vérifié</p>
              <p className="text-xs text-green-600 font-medium mt-0.5">Votre identité est confirmée. Accès complet à la plateforme.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebProfile;
