import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLayout } from '../../context/LayoutContext';
import { Shield, Check, Zap, Eye, FileText, Smartphone } from 'lucide-react';

const features = [
  { icon: Zap, label: 'Rapide', desc: 'Devis en quelques minutes' },
  { icon: Eye, label: 'Fiable', desc: 'Inspecteurs certifiés' },
  { icon: FileText, label: 'Certifié', desc: 'Documents officiels' },
];

const WebSplash = () => {
  const navigate = useNavigate();
  const { switchToMobile } = useLayout();

  return (
    <div className="min-h-screen w-screen flex overflow-hidden">
      {/* ── Left Brand Panel ── */}
      <div className="w-2/5 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-950 flex flex-col justify-between p-12 relative overflow-hidden select-none">
        {/* Ambient glows */}
        <div className="absolute top-[-15%] left-[-20%] w-[400px] h-[400px] rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-20%] w-[350px] h-[350px] rounded-full bg-blue-300/8 blur-3xl pointer-events-none" />

        {/* Top Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
            <Shield size={20} className="text-white" strokeWidth={2} />
          </div>
          <span className="text-white font-extrabold text-lg tracking-tight">InspectFlow</span>
        </div>

        {/* Center Brand */}
        <div className="relative z-10 flex flex-col items-start">
          <div className="relative w-28 h-28 bg-white/10 rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl mb-8 backdrop-blur-md animate-float">
            <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Shield size={44} className="text-white" strokeWidth={2} />
            </div>
            <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-green-500 flex items-center justify-center border-2 border-white shadow-md animate-bounce">
              <Check size={18} strokeWidth={3} className="text-white" />
            </div>
          </div>

          <h1 className="text-4xl font-extrabold text-white leading-tight tracking-tight mb-3">
            Votre portail<br />d'inspection<br />intelligent
          </h1>
          <p className="text-blue-200 text-base leading-relaxed max-w-xs">
            Gérez vos demandes de contrôle et obtenez des devis certifiés en temps réel.
          </p>

          {/* Feature pills */}
          <div className="flex flex-col gap-3 mt-8">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-blue-200" />
                </div>
                <div>
                  <span className="text-white text-sm font-bold">{label}</span>
                  <p className="text-blue-300 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-blue-400/60 text-xs relative z-10">© 2026 InspectFlow · Tous droits réservés</p>
      </div>

      {/* ── Right CTA Panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center bg-white px-12 relative">
        {/* Mobile View Toggle */}
        <button
          onClick={switchToMobile}
          className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500 text-xs font-semibold hover:border-slate-300 hover:text-slate-700 transition-all cursor-pointer"
        >
          <Smartphone size={12} />
          Vue Mobile
        </button>
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Bienvenue 👋</h2>
            <p className="text-slate-500 text-base">Connectez-vous ou créez un compte pour accéder à votre espace.</p>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => navigate('/login')}
              className="w-full py-4 rounded-2xl bg-primary text-white font-bold text-base shadow-lg shadow-blue-500/20 hover:bg-primary-hover transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Se connecter
            </button>
            <button
              onClick={() => navigate('/register')}
              className="w-full py-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-700 font-bold text-base hover:border-primary hover:text-primary hover:bg-blue-50/50 transition-all duration-200 cursor-pointer"
            >
              Créer un compte
            </button>
          </div>

          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-slate-400 text-xs font-semibold">PLATEFORME SÉCURISÉE</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <div className="flex justify-center gap-6 text-center">
            {[['16+', 'Années d\'expérience'], ['2 400+', 'Inspections réalisées'], ['98%', 'Satisfaction client']].map(([num, label]) => (
              <div key={num}>
                <p className="text-xl font-extrabold text-primary">{num}</p>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebSplash;
