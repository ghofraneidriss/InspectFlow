import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/ui/BottomNav';
import Header from '../components/ui/Header';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Building, Settings, Bell, HelpCircle, Info, ChevronRight, LogOut, Mail, Phone, UserCheck } from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate('/splash');
  };

  const menuItems = [
    { label: "Informations entreprise", icon: Building, path: "/profile/info" },
    { label: "Mes préférences", icon: Settings, path: "/profile/preferences" },
    { label: "Notifications", icon: Bell, path: "/profile/notifications" },
    { label: "Aide & support", icon: HelpCircle, path: "/profile/help" },
    { label: "À propos", icon: Info, path: "/profile/about" }
  ];

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      <Header title="Mon profil" showBack={false} />

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        {/* Profile Card Summary */}
        <Card className="text-center p-6 mb-5 select-none flex flex-col items-center">
          {/* Initials Avatar */}
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-2xl shadow-lg shadow-blue-500/20 mb-3 border-4 border-white select-none">
            {user?.contact || "TS"}
          </div>

          {/* Name & Role */}
          <h3 className="text-lg font-bold text-slate-800 leading-tight">
            {user?.name || "TechVision SARL"}
          </h3>
          <span className="text-[11px] font-semibold text-slate-400 mt-0.5 tracking-wider uppercase">
            {user?.role || "Responsable"}
          </span>

          {/* Inline Email & Phone */}
          <div className="w-full border-t border-slate-100 mt-4 pt-3.5 flex flex-col gap-2 text-left text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-2.5">
              <Mail size={15} className="text-slate-400" />
              <span>{user?.email || "contact@techvision.com"}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={15} className="text-slate-400" />
              <span>{user?.phone || "+33 6 12 34 56 78"}</span>
            </div>
          </div>
        </Card>

        {/* Menu list */}
        <Card className="p-0 overflow-hidden mb-6 text-left select-none">
          <div className="flex flex-col">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => alert(`Fonctionnalité de démonstration : ${item.label}`)}
                  className="flex items-center justify-between p-4 bg-white hover:bg-slate-50 active:bg-slate-100 border-b border-slate-50 last:border-b-0 transition-colors w-full cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 text-slate-700">
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 shadow-inner">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-bold text-slate-800">{item.label}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </button>
              );
            })}
          </div>
        </Card>

        {/* Logout Button */}
        <div className="pb-6">
          <Button
            onClick={handleLogout}
            variant="danger"
            className="w-full py-4 text-base font-bold shadow-lg flex items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Se déconnecter
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
