import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/ui/Header';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Building, User, Mail, Phone, Lock } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useApp();

  const [formData, setFormData] = useState({
    companyName: '',
    managerName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [successFields, setSuccessFields] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    let error = '';
    let success = false;

    if (!value) {
      error = 'Ce champ est requis';
    } else {
      switch (name) {
        case 'companyName':
          if (value.length < 2) error = 'Le nom doit faire au moins 2 caractères';
          else success = true;
          break;
        case 'managerName':
          if (value.length < 3) error = 'Le nom doit faire au moins 3 caractères';
          else success = true;
          break;
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) error = 'Adresse email invalide';
          else success = true;
          break;
        case 'phone':
          const phoneRegex = /^[+0-9]{8,15}$/;
          if (!phoneRegex.test(value.replace(/\s/g, ''))) error = 'Numéro de téléphone invalide';
          else success = true;
          break;
        case 'password':
          if (value.length < 6) error = 'Le mot de passe doit faire au moins 6 caractères';
          else success = true;
          break;
        case 'confirmPassword':
          if (value !== formData.password) error = 'Les mots de passe ne correspondent pas';
          else success = true;
          break;
        default:
          break;
      }
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    setSuccessFields(prev => ({ ...prev, [name]: success }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);

    // If password changed, re-validate confirm password
    if (name === 'password' && formData.confirmPassword) {
      setTimeout(() => {
        validateField('confirmPassword', formData.confirmPassword);
      }, 50);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Validate all fields before submit
    const newErrors = {};
    const newSuccess = {};

    Object.keys(formData).forEach(key => {
      let val = formData[key];
      let error = '';
      let success = false;

      if (!val) {
        error = 'Ce champ est requis';
      } else {
        if (key === 'companyName' && val.length < 2) error = 'Le nom doit faire au moins 2 caractères';
        else if (key === 'managerName' && val.length < 3) error = 'Le nom doit faire au moins 3 caractères';
        else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) error = 'Adresse email invalide';
        else if (key === 'phone' && !/^[+0-9]{8,15}$/.test(val.replace(/\s/g, ''))) error = 'Numéro de téléphone invalide';
        else if (key === 'password' && val.length < 6) error = 'Le mot de passe doit faire au moins 6 caractères';
        else if (key === 'confirmPassword' && val !== formData.password) error = 'Les mots de passe ne correspondent pas';
        else success = true;
      }

      if (error) newErrors[key] = error;
      newSuccess[key] = success;
    });

    setErrors(newErrors);
    setSuccessFields(newSuccess);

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

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      <Header title="Inscription" showBack={true} onBack={() => navigate('/splash')} />

      <div className="flex-1 overflow-y-auto px-6 py-4 no-scrollbar">
        {/* Title */}
        <div className="text-left mb-6 mt-2">
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Créer un compte</h2>
          <p className="text-slate-500 text-sm">Rejoignez la plateforme InspectFlow</p>
        </div>

        {/* API Error Banner */}
        {apiError && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
            <span className="text-red-500 mt-0.5">⚠</span>
            <span>{apiError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col">
          <Input
            label="Nom de l'entreprise"
            name="companyName"
            id="companyName"
            placeholder="Ex: TechVision SARL"
            value={formData.companyName}
            onChange={handleChange}
            error={errors.companyName}
            success={successFields.companyName}
            icon={Building}
          />

          <Input
            label="Nom du responsable"
            name="managerName"
            id="managerName"
            placeholder="Ex: Jean Dupont"
            value={formData.managerName}
            onChange={handleChange}
            error={errors.managerName}
            success={successFields.managerName}
            icon={User}
          />

          <Input
            label="Email professionnel"
            name="email"
            id="email"
            type="email"
            placeholder="contact@entreprise.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            success={successFields.email}
            icon={Mail}
          />

          <Input
            label="Téléphone"
            name="phone"
            id="phone"
            type="tel"
            placeholder="+33 6 12 34 56 78"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            success={successFields.phone}
            icon={Phone}
          />

          <Input
            label="Mot de passe"
            name="password"
            id="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            success={successFields.password}
            icon={Lock}
          />

          <Input
            label="Confirmer le mot de passe"
            name="confirmPassword"
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            success={successFields.confirmPassword}
            icon={Lock}
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-4 mb-6 text-base font-bold shadow-lg"
          >
            {loading ? 'Création en cours...' : 'Créer mon compte'}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center pb-8">
          <button
            onClick={() => navigate('/login')}
            className="text-xs text-slate-500 hover:text-primary transition-colors cursor-pointer"
          >
            Déjà un compte ? <span className="text-primary font-semibold underline">Se connecter</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
