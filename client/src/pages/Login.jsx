import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/ui/Header';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const [formData, setFormData] = useState({
    email: 'contact@techvision.com', // Pre-filled for the demo
    password: 'password123'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const newErrors = {};
    if (!formData.email) newErrors.email = 'Veuillez saisir votre email';
    if (!formData.password) newErrors.password = 'Veuillez saisir votre mot de passe';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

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
    <div className="h-full flex flex-col bg-bg-gray">
      <Header title="Connexion" showBack={true} onBack={() => navigate('/splash')} />

      <div className="flex-1 flex flex-col justify-between px-6 py-6 no-scrollbar">
        {/* Title and Greeting */}
        <div className="text-left mb-8 mt-2">
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">
            Bonjour,<br />
            Bienvenue 🤝
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Saisissez vos identifiants pour vous connecter
          </p>
        </div>

        {/* API Error Banner */}
        {apiError && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
            <span className="text-red-500 mt-0.5">⚠</span>
            <span>{apiError}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-start">
          <Input
            label="Email"
            name="email"
            id="email"
            type="email"
            placeholder="contact@techvision.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={Mail}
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
            icon={Lock}
          />

          <div className="text-right -mt-2 mb-6">
            <button
              type="button"
              className="text-xs text-primary font-medium hover:underline cursor-pointer"
              onClick={() => alert("Fonctionnalité de démonstration : Le mot de passe par défaut est 'password123'.")}
            >
              Mot de passe oublié ?
            </button>
          </div>

          <Button
            type="submit"
            loading={loading}
            className="w-full py-3.5 text-base font-bold shadow-lg"
          >
            Se connecter
          </Button>
        </form>

        {/* Bottom Footer */}
        <div className="text-center mt-auto pt-6">
          <button
            onClick={() => navigate('/register')}
            className="text-xs text-slate-500 hover:text-primary transition-colors cursor-pointer"
          >
            Pas encore de compte ? <span className="text-primary font-semibold underline">Créer un compte</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
