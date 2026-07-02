import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Shield, Check, Building, User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

const WebRegister = () => {
  const navigate = useNavigate();
  const { register } = useApp();

  const [formData, setFormData] = useState({
    companyName: '', managerName: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [successFields, setSuccessFields] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateField = (name, value) => {
    let error = '';
    let success = false;
    if (!value) { error = 'Ce champ est requis'; }
    else {
      switch (name) {
        case 'companyName': if (value.length < 2) error = 'Minimum 2 caractères'; else success = true; break;
        case 'managerName': if (value.length < 3) error = 'Minimum 3 caractères'; else success = true; break;
        case 'email': if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Email invalide'; else success = true; break;
        case 'phone': if (!/^[+0-9]{8,15}$/.test(value.replace(/\s/g, ''))) error = 'Numéro invalide'; else success = true; break;
        case 'password': if (value.length < 6) error = 'Minimum 6 caractères'; else success = true; break;
        case 'confirmPassword': if (value !== formData.password) error = 'Les mots de passe ne correspondent pas'; else success = true; break;
        default: break;
      }
    }
    setErrors(prev => ({ ...prev, [name]: error }));
    setSuccessFields(prev => ({ ...prev, [name]: success }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (!formData[key]) newErrors[key] = 'Ce champ est requis';
      else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[key])) newErrors[key] = 'Email invalide';
      else if (key === 'password' && formData[key].length < 6) newErrors[key] = 'Minimum 6 caractères';
      else if (key === 'confirmPassword' && formData[key] !== formData.password) newErrors[key] = 'Les mots de passe ne correspondent pas';
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      try {
        setLoading(true);
        await register(formData);
        navigate('/dashboard');
      } catch (err) {
        setApiError(err.message || 'Une erreur est survenue. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    }
  };

  const Field = ({ id, name, label, type = 'text', placeholder, icon: Icon, isPassword, showToggle, onToggle }) => (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor={id}>{label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          id={id}
          name={name}
          type={isPassword ? (showToggle ? 'text' : 'password') : type}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full pl-10 ${isPassword ? 'pr-10' : 'pr-4'} py-2.5 rounded-xl border text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 transition-all ${
            errors[name] ? 'border-red-400 focus:border-red-400 focus:ring-red-50' :
            successFields[name] ? 'border-green-400 focus:border-green-400 focus:ring-green-50' :
            'border-slate-200 focus:border-primary focus:ring-blue-50'
          }`}
        />
        {isPassword && (
          <button type="button" onClick={onToggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
            {showToggle ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
        {successFields[name] && !isPassword && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
            <Check size={11} strokeWidth={3} className="text-white" />
          </div>
        )}
      </div>
      {errors[name] && <p className="text-red-500 text-xs mt-1 font-medium">{errors[name]}</p>}
    </div>
  );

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
          <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">
            Rejoignez la plateforme InspectFlow
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed mb-8">
            Créez votre compte entreprise et accédez à la gestion de vos inspections en toute simplicité.
          </p>

          {[
            ['Inscription gratuite', 'Aucun frais de création de compte'],
            ['Devis en temps réel', 'Estimations automatiques et précises'],
            ['Documents officiels', 'Rapports PDF téléchargeables'],
          ].map(([title, desc]) => (
            <div key={title} className="flex items-start gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check size={14} className="text-green-400" strokeWidth={3} />
              </div>
              <div>
                <p className="text-white text-sm font-bold">{title}</p>
                <p className="text-blue-300 text-xs mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-blue-400/60 text-xs relative z-10">© 2026 InspectFlow · Tous droits réservés</p>
      </div>

      {/* ── Right Register Form ── */}
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center bg-white px-12 py-10">
        <div className="w-full max-w-lg">
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Créer un compte</h1>
            <p className="text-slate-500 text-sm">Tous les champs sont obligatoires.</p>
          </div>

          {/* API Error Banner */}
          {apiError && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
              <span className="text-red-500 mt-0.5">⚠</span>
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Row 1 */}
            <div className="grid grid-cols-2 gap-4">
              <Field id="reg-company" name="companyName" label="Nom de l'entreprise" placeholder="Ex: TechVision SARL" icon={Building} />
              <Field id="reg-manager" name="managerName" label="Nom du responsable" placeholder="Ex: Jean Dupont" icon={User} />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-4">
              <Field id="reg-email" name="email" label="Email professionnel" type="email" placeholder="contact@entreprise.com" icon={Mail} />
              <Field id="reg-phone" name="phone" label="Téléphone" type="tel" placeholder="+33 6 12 34 56 78" icon={Phone} />
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-4">
              <Field id="reg-password" name="password" label="Mot de passe" placeholder="••••••••" icon={Lock} isPassword showToggle={showPwd} onToggle={() => setShowPwd(v => !v)} />
              <Field id="reg-confirm" name="confirmPassword" label="Confirmer le mot de passe" placeholder="••••••••" icon={Lock} isPassword showToggle={showConfirm} onToggle={() => setShowConfirm(v => !v)} />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Création en cours...</>
              ) : 'Créer mon compte'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Déjà un compte ?{' '}
            <button onClick={() => navigate('/login')} className="text-primary font-bold hover:underline cursor-pointer">
              Se connecter
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebRegister;
