import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/ui/Header';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Zap, Building2, Flame, Shield, User, Phone, MapPin, Calendar, Check } from 'lucide-react';
import { clsx } from 'clsx';

const NewQuote = () => {
  const navigate = useNavigate();
  const { addQuote, calculateEstimate } = useApp();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Form states
  const [type, setType] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  
  // Param parameters
  const [area, setArea] = useState(150);
  const [rooms, setRooms] = useState(5);
  const [complexity, setComplexity] = useState('standard');
  const [price, setPrice] = useState(0);

  // Recalculate price estimate when parameters change
  useEffect(() => {
    if (type) {
      const computed = calculateEstimate(type, area, rooms, complexity);
      setPrice(computed);
    }
  }, [type, area, rooms, complexity, calculateEstimate]);

  const handleTypeSelect = (selectedType) => {
    setType(selectedType);
  };

  const handleNextStep = () => {
    if (step === 1 && !type) return;
    if (step === 2 && (!clientName || !clientContact || !address || !date)) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setLoading(true);

    try {
      await addQuote({
        type,
        clientName,
        clientContact,
        address,
        price,
        date,
        details: {
          areaSize: area,
          rooms,
          complexity,
          criticalPoints: Math.round(rooms * 0.3)
        }
      });
      navigate('/my-quotes');
    } catch (err) {
      setApiError(err.message || 'Erreur lors de la création de la demande.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      <Header
        title="Nouvelle demande"
        showBack={true}
        onBack={step === 1 ? () => navigate('/dashboard') : handlePrevStep}
      />

      {/* Stepper Progress Indicator */}
      <div className="bg-white px-6 py-3 border-b border-slate-100 flex flex-col gap-1.5 select-none">
        <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
          <span>Étape {step} sur 3</span>
          <span className="text-primary">
            {step === 1 && "Type d'inspection"}
            {step === 2 && "Coordonnées"}
            {step === 3 && "Estimation & Validation"}
          </span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Stepper Content */}
      <div className="flex-1 overflow-y-auto px-6 py-5 no-scrollbar flex flex-col justify-between">
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="text-left mb-6">
              <h2 className="text-lg font-bold text-slate-900">Type d'inspection</h2>
              <p className="text-slate-500 text-xs mt-0.5">Quel type de contrôle souhaitez-vous réaliser ?</p>

              {/* Selection cards */}
              <div className="grid grid-cols-2 gap-4 mt-5">
                {/* Electric */}
                <Card
                  onClick={() => handleTypeSelect('electric')}
                  className={clsx(
                    "relative p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all duration-200 select-none",
                    type === 'electric'
                      ? "border-primary bg-blue-50/50 shadow-md ring-2 ring-blue-100 scale-102"
                      : "border-slate-100 hover:border-slate-300"
                  )}
                >
                  {type === 'electric' && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-inner">
                    <Zap size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Électrique</span>
                </Card>

                {/* Building */}
                <Card
                  onClick={() => handleTypeSelect('building')}
                  className={clsx(
                    "relative p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all duration-200 select-none",
                    type === 'building'
                      ? "border-primary bg-orange-50/50 shadow-md ring-2 ring-orange-100 scale-102"
                      : "border-slate-100 hover:border-slate-300"
                  )}
                >
                  {type === 'building' && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 mb-3 shadow-inner">
                    <Building2 size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Bâtiment</span>
                </Card>

                {/* Fire */}
                <Card
                  onClick={() => handleTypeSelect('fire')}
                  className={clsx(
                    "relative p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all duration-200 select-none",
                    type === 'fire'
                      ? "border-primary bg-red-50/50 shadow-md ring-2 ring-red-100 scale-102"
                      : "border-slate-100 hover:border-slate-300"
                  )}
                >
                  {type === 'fire' && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-600 mb-3 shadow-inner">
                    <Flame size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Incendie</span>
                </Card>

                {/* Security */}
                <Card
                  onClick={() => handleTypeSelect('security')}
                  className={clsx(
                    "relative p-4 flex flex-col items-center justify-center text-center cursor-pointer border-2 transition-all duration-200 select-none",
                    type === 'security'
                      ? "border-primary bg-purple-50/50 shadow-md ring-2 ring-purple-100 scale-102"
                      : "border-slate-100 hover:border-slate-300"
                  )}
                >
                  {type === 'security' && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-3 shadow-inner">
                    <Shield size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Sécurité</span>
                </Card>
              </div>
            </div>

            <Button
              onClick={handleNextStep}
              disabled={!type}
              className="w-full py-4 text-base font-bold shadow-lg"
            >
              Suivant
            </Button>
          </div>
        )}

        {/* Step 2: Information detail */}
        {step === 2 && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="text-left mb-6">
              <h2 className="text-lg font-bold text-slate-900">Coordonnées</h2>
              <p className="text-slate-500 text-xs mt-0.5">Saisissez les informations de contact pour cette inspection.</p>

              <div className="flex flex-col mt-5">
                <Input
                  label="Nom du client"
                  id="clientName"
                  placeholder="Ex: Boulangerie Durand"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  icon={User}
                />

                <Input
                  label="Contact client (Nom ou Tél)"
                  id="clientContact"
                  placeholder="Ex: Jean Durand - 06 12 34 56 78"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  icon={Phone}
                />

                <Input
                  label="Adresse de l'inspection"
                  id="address"
                  placeholder="Ex: 12 Rue de la Paix, Paris"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  icon={MapPin}
                />

                <Input
                  label="Date souhaitée"
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  icon={Calendar}
                />
              </div>
            </div>

            <Button
              onClick={handleNextStep}
              className="w-full py-4 text-base font-bold shadow-lg"
            >
              Suivant
            </Button>
          </div>
        )}

        {/* Step 3: Parameters & Estimate */}
        {step === 3 && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="text-left mb-6">
              <h2 className="text-lg font-bold text-slate-900">Paramètres de l'inspection</h2>
              <p className="text-slate-500 text-xs mt-0.5">Ajustez la taille et la complexité pour affiner le prix.</p>

              {/* Summary Details */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-6 text-sm flex flex-col gap-3">
                <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">Type</span>
                  <span className="font-bold text-slate-800 capitalize">{type === 'electric' ? 'Électrique' : type === 'building' ? 'Bâtiment' : type === 'fire' ? 'Incendie' : 'Sécurité'}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">Lieu</span>
                  <span className="font-semibold text-slate-800 text-right truncate max-w-[200px]">{address}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Date</span>
                  <span className="font-semibold text-slate-800">{new Date(date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              {/* API Error Banner */}
              {apiError && (
                <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">⚠</span>
                  <span>{apiError}</span>
                </div>
              )}

              <div className="flex flex-col mt-5">
                {/* Area Input */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-semibold text-slate-800">Superficie (m²)</label>
                    <span className="text-sm font-bold text-primary">{area} m²</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1000"
                    step="10"
                    value={area}
                    onChange={(e) => setArea(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                    <span>20 m²</span>
                    <span>500 m²</span>
                    <span>1000 m²</span>
                  </div>
                </div>

                {/* Rooms Input */}
                <div className="mb-4 text-left">
                  <label className="text-sm font-semibold text-slate-800 mb-1.5 block">Nombre de pièces / zones</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setRooms(prev => Math.max(1, prev - 1))}
                      className="w-12 h-12 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center font-bold text-lg hover:border-slate-300 active:bg-slate-50 cursor-pointer select-none"
                    >
                      -
                    </button>
                    <div className="flex-1 h-12 bg-white border-2 border-slate-200 rounded-xl flex items-center justify-center font-bold text-base text-slate-800 select-none">
                      {rooms}
                    </div>
                    <button
                      type="button"
                      onClick={() => setRooms(prev => prev + 1)}
                      className="w-12 h-12 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center font-bold text-lg hover:border-slate-300 active:bg-slate-50 cursor-pointer select-none"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Complexity Select */}
                <Select
                  label="Niveau de complexité"
                  id="complexity"
                  value={complexity}
                  onChange={(e) => setComplexity(e.target.value)}
                  options={[
                    { value: 'low', label: 'Faible (Installations simples)' },
                    { value: 'standard', label: 'Standard (Moyenne)' },
                    { value: 'high', label: 'Élevé (Haute technicité)' }
                  ]}
                />

                {/* Dynamic Price Calculation Panel */}
                <div className="mt-5 p-5 bg-blue-50 border border-blue-100 rounded-2xl text-center shadow-sm select-none">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-1">
                    Estimation du devis
                  </span>
                  <h3 className="text-3xl font-extrabold text-primary mb-1">
                    {price.toLocaleString('fr-FR')} €
                  </h3>
                  <p className="text-[10px] text-blue-500/80 font-medium">
                    Calculé en temps réel sur la base de vos critères
                  </p>
                </div>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              loading={loading}
              className="w-full py-4 text-base font-bold shadow-lg"
            >
              Valider la demande
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewQuote;
