import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Shield, Check, Mail, Lock, Eye, EyeOff } from 'lucide-react';

const WebLogin = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const [formData, setFormData] = useState({
    email: 'contact@techvision.com',
    password: 'password123',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Veuillez saisir votre email';
    if (!formData.password) newErrors.password = 'Veuillez saisir votre mot de passe';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    try {
      setLoading(true);
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.message || 'Email ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex overflow-hidden">
      {/* ── Left Brand Panel ── */}
      <div className="w-2/5 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-950 flex flex-col justify-between p-12 relative overflow-hidden select-none">
        <div className="absolute top-[-15%] left-[-20%] w-[400px] h-[400px] rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-20%] w-[350px] h-[350px] rounded-full bg-blue-300/8 blur-3xl pointer-events-none" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
            <Shield size={20} className="text-white" strokeWidth={2} />
          </div>
          <span className="text-white font-extrabold text-lg tracking-tight">InspectFlow</span>
        </div>

        <div className="relative z-10">
          <div className="relative w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl mb-8 backdrop-blur-md">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Shield size={32} className="text-white" strokeWidth={2} />
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-green-500 flex items-center justify-center border-2 border-white shadow-md">
              <Check size={14} strokeWidth={3} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-white leading-tight mb-3">
            Bonjour,<br />TechVision SARL 🤝
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed">
            Accédez à votre espace de gestion des inspections et de vos devis certifiés.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {['Connexion sécurisée SSL', 'Données chiffrées', 'Accès 24h/24'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-400/30 flex items-center justify-center">
                  <Check size={9} className="text-green-400" strokeWidth={3} />
                </div>
                <span className="text-blue-200 text-xs font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-blue-400/60 text-xs relative z-10">© 2026 InspectFlow · Tous droits réservés</p>
      </div>

      {/* ── Right Login Form ── */}
      <div className="flex-1 flex flex-col items-center justify-center bg-white px-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Connexion</h1>
            <p className="text-slate-500 text-sm">Saisissez vos identifiants pour accéder à votre espace.</p>
          </div>

          {/* API Error Banner */}
          {apiError && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
              <span className="text-red-500 mt-0.5">⚠</span>
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="web-email">Email</label>
              <div className="relative">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="web-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@entreprise.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 transition-all ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-50' : 'border-slate-200 focus:border-primary focus:ring-blue-50'}`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="web-password">Mot de passe</label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="web-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 transition-all ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-50' : 'border-slate-200 focus:border-primary focus:ring-blue-50'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
            </div>

            {/* Forgot password */}
            <div className="text-right -mt-2">
              <button
                type="button"
                className="text-xs text-primary font-semibold hover:underline cursor-pointer"
                onClick={() => alert("Fonctionnalité de démonstration : Le mot de passe par défaut est 'password123'.")}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Connexion...
                </span>
              ) : 'Se connecter'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Pas encore de compte ?{' '}
            <button onClick={() => navigate('/register')} className="text-primary font-bold hover:underline cursor-pointer">
              Créer un compte
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebLogin;
