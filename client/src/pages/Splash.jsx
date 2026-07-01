import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Shield, Check } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col justify-between bg-gradient-to-b from-blue-900 via-blue-800 to-blue-950 text-white p-6 relative overflow-hidden select-none">
      {/* Background graphic elements */}
      <div className="absolute top-[-10%] left-[-20%] w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-20%] w-[300px] h-[300px] rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>

      {/* Top spacer */}
      <div></div>

      {/* Center Brand Identity */}
      <div className="flex flex-col items-center justify-center text-center animate-float">
        {/* Animated Icon Emblem */}
        <div className="relative w-28 h-28 bg-white/10 rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl mb-6 backdrop-blur-md">
          <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Shield size={44} className="text-white" strokeWidth={2} />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center border-2 border-white shadow-md animate-bounce">
            <Check size={16} strokeWidth={3} />
          </div>
        </div>

        {/* Title & Tagline */}
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2 select-none">
          InspectFlow
        </h1>
        <p className="text-blue-200 text-sm max-w-[240px] leading-relaxed select-none">
          Votre portail d'inspection intelligent
        </p>
      </div>

      {/* Badges and Call to Actions */}
      <div className="flex flex-col gap-6 items-center">
        {/* Pills / Badges */}
        <div className="flex items-center gap-2">
          <span className="bg-white/10 text-white/95 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            Rapide
          </span>
          <span className="bg-white/10 text-white/95 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            Fiable
          </span>
          <span className="bg-white/10 text-white/95 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            Certifié
          </span>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-4">
          <Button
            variant="secondary"
            className="w-full py-3.5 bg-white text-blue-900 hover:bg-blue-50 hover:text-blue-950 font-bold shadow-xl border-none transition-transform"
            onClick={() => navigate('/login')}
          >
            Commencer
          </Button>

          <button
            onClick={() => navigate('/login')}
            className="text-xs text-blue-200 hover:text-white transition-colors cursor-pointer pb-2"
          >
            Déjà un compte ? <span className="underline font-semibold">Se connecter</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Splash;
