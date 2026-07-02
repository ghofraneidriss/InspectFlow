import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Zap, Building2, Flame, Shield, User, Phone, MapPin, Calendar, Check, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

const INSPECTION_TYPES = [
  { key: 'electric', label: 'Électrique', icon: Zap, bg: 'bg-blue-50', iconColor: 'text-blue-600', border: 'border-blue-200', ring: 'ring-blue-100', selectedBg: 'bg-blue-50/50' },
  { key: 'building', label: 'Bâtiment', icon: Building2, bg: 'bg-orange-50', iconColor: 'text-orange-600', border: 'border-orange-200', ring: 'ring-orange-100', selectedBg: 'bg-orange-50/50' },
  { key: 'fire', label: 'Incendie', icon: Flame, bg: 'bg-red-50', iconColor: 'text-red-600', border: 'border-red-200', ring: 'ring-red-100', selectedBg: 'bg-red-50/50' },
  { key: 'security', label: 'Sécurité', icon: Shield, bg: 'bg-purple-50', iconColor: 'text-purple-600', border: 'border-purple-200', ring: 'ring-purple-100', selectedBg: 'bg-purple-50/50' },
];

const STEPS = [
  { num: 1, label: "Type d'inspection" },
  { num: 2, label: 'Coordonnées' },
  { num: 3, label: 'Estimation & Validation' },
];

const WebNewQuote = () => {
  const navigate = useNavigate();
  const { addQuote, calculateEstimate } = useApp();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const [type, setType] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [area, setArea] = useState(150);
  const [rooms, setRooms] = useState(5);
  const [complexity, setComplexity] = useState('standard');
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (type) setPrice(calculateEstimate(type, area, rooms, complexity));
  }, [type, area, rooms, complexity, calculateEstimate]);

  const handleNext = () => {
    if (step === 1 && !type) return;
    if (step === 2 && (!clientName || !clientContact || !address || !date)) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setStep(s => s + 1);
  };

  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setLoading(true);
    try {
      await addQuote({ type, clientName, clientContact, address, price, date, details: { areaSize: area, rooms, complexity, criticalPoints: Math.round(rooms * 0.3) } });
      navigate('/my-quotes');
    } catch (err) {
      setApiError(err.message || 'Erreur lors de la création de la demande.');
    } finally {
      setLoading(false);
    }
  };

  const selectedType = INSPECTION_TYPES.find(t => t.key === type);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Nouvelle demande de devis</h1>
        <p className="text-slate-500 text-sm mt-1">Complétez les 3 étapes pour soumettre votre demande d'inspection.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* ── Left: Step Indicator ── */}
        <div className="col-span-1">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5">Progression</h3>
            <div className="flex flex-col gap-1 relative">
              {STEPS.map(({ num, label }) => {
                const isDone = step > num;
                const isCurrent = step === num;
                return (
                  <div key={num} className="flex items-start gap-3 relative">
                    {/* Connector line */}
                    {num < 3 && (
                      <div className={clsx('absolute left-[15px] top-8 w-0.5 h-8', isDone ? 'bg-primary' : 'bg-slate-100')} />
                    )}
                    {/* Bullet */}
                    <div className={clsx(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold border-2 transition-all duration-300 z-10',
                      isDone && 'bg-primary border-primary text-white',
                      isCurrent && 'bg-white border-primary text-primary shadow-md shadow-blue-100',
                      !isDone && !isCurrent && 'bg-slate-50 border-slate-200 text-slate-400'
                    )}>
                      {isDone ? <Check size={14} strokeWidth={3} /> : num}
                    </div>
                    {/* Label */}
                    <div className="pb-6">
                      <p className={clsx(
                        'text-sm font-bold transition-colors',
                        isCurrent ? 'text-slate-900' : isDone ? 'text-green-600' : 'text-slate-400'
                      )}>
                        {label}
                      </p>
                      {isCurrent && <p className="text-xs text-slate-400 mt-0.5">En cours</p>}
                      {isDone && <p className="text-xs text-green-500 mt-0.5">Complété</p>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary (visible after step 1) */}
            {selectedType && (
              <div className="mt-2 pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sélection</p>
                <div className={clsx('flex items-center gap-2 p-2.5 rounded-xl border', selectedType.selectedBg, selectedType.border)}>
                  <div className={clsx('w-7 h-7 rounded-lg flex items-center justify-center', selectedType.bg)}>
                    <selectedType.icon size={14} className={selectedType.iconColor} />
                  </div>
                  <span className="text-xs font-bold text-slate-800">{selectedType.label}</span>
                </div>
              </div>
            )}

            {price > 0 && (
              <div className="mt-3 p-3 rounded-xl bg-blue-50 border border-blue-100 text-center">
                <p className="text-[10px] font-semibold text-blue-500 uppercase tracking-wide">Estimation</p>
                <p className="text-xl font-extrabold text-primary">{price.toLocaleString('fr-FR')} €</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Step Content ── */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            {/* Step 1 */}
            {step === 1 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-1">Type d'inspection</h2>
                <p className="text-slate-500 text-sm mb-6">Quel type de contrôle souhaitez-vous réaliser ?</p>
                <div className="grid grid-cols-2 gap-4">
                  {INSPECTION_TYPES.map(({ key, label, icon: Icon, bg, iconColor, border, ring, selectedBg }) => (
                    <button
                      key={key}
                      onClick={() => setType(key)}
                      className={clsx(
                        'relative p-6 flex flex-col items-center justify-center text-center rounded-2xl border-2 transition-all duration-200 cursor-pointer',
                        type === key
                          ? `${border} ${selectedBg} shadow-md ring-2 ${ring} scale-[1.02]`
                          : 'border-slate-100 hover:border-slate-300 bg-white hover:shadow-sm'
                      )}
                    >
                      {type === key && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                          <Check size={11} strokeWidth={3} />
                        </div>
                      )}
                      <div className={clsx('w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-inner', bg)}>
                        <Icon size={28} className={iconColor} />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{label}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end mt-8">
                  <button
                    onClick={handleNext}
                    disabled={!type}
                    className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-2 cursor-pointer"
                  >
                    Suivant <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-1">Coordonnées</h2>
                <p className="text-slate-500 text-sm mb-6">Saisissez les informations de contact pour cette inspection.</p>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Nom du client" id="clientName" placeholder="Ex: Boulangerie Durand" value={clientName} onChange={e => setClientName(e.target.value)} icon={User} />
                  <Input label="Contact client" id="clientContact" placeholder="Ex: Jean Durand - 06 12 34 56 78" value={clientContact} onChange={e => setClientContact(e.target.value)} icon={Phone} />
                  <div className="col-span-2">
                    <Input label="Adresse de l'inspection" id="address" placeholder="Ex: 12 Rue de la Paix, Paris" value={address} onChange={e => setAddress(e.target.value)} icon={MapPin} />
                  </div>
                  <div className="col-span-2">
                    <Input label="Date souhaitée" id="date" type="date" value={date} onChange={e => setDate(e.target.value)} icon={Calendar} />
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={handleBack} className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all cursor-pointer">
                    Retour
                  </button>
                  <button onClick={handleNext} className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-primary-hover transition-all flex items-center gap-2 cursor-pointer">
                    Suivant <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <form onSubmit={handleSubmit}>
                <h2 className="text-lg font-bold text-slate-900 mb-1">Paramètres de l'inspection</h2>
                <p className="text-slate-500 text-sm mb-6">Ajustez la taille et la complexité pour affiner le prix.</p>

                {apiError && (
                  <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">⚠</span>
                    <span>{apiError}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-semibold text-slate-800">Superficie (m²)</label>
                      <span className="text-sm font-bold text-primary">{area} m²</span>
                    </div>
                    <input
                      type="range" min="20" max="1000" step="10" value={area}
                      onChange={e => setArea(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                      <span>20 m²</span><span>500 m²</span><span>1000 m²</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-800 mb-2 block">Nombre de pièces / zones</label>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setRooms(r => Math.max(1, r - 1))} className="w-11 h-11 rounded-xl bg-slate-50 border-2 border-slate-200 flex items-center justify-center font-bold text-lg hover:border-slate-300 cursor-pointer">-</button>
                      <div className="flex-1 h-11 bg-slate-50 border-2 border-slate-200 rounded-xl flex items-center justify-center font-bold text-base text-slate-800">{rooms}</div>
                      <button type="button" onClick={() => setRooms(r => r + 1)} className="w-11 h-11 rounded-xl bg-slate-50 border-2 border-slate-200 flex items-center justify-center font-bold text-lg hover:border-slate-300 cursor-pointer">+</button>
                    </div>
                  </div>

                  <div>
                    <Select
                      label="Niveau de complexité"
                      id="complexity"
                      value={complexity}
                      onChange={e => setComplexity(e.target.value)}
                      options={[
                        { value: 'low', label: 'Faible (Installations simples)' },
                        { value: 'standard', label: 'Standard (Moyenne)' },
                        { value: 'high', label: 'Élevé (Haute technicité)' },
                      ]}
                    />
                  </div>

                  <div className="col-span-2 p-6 bg-gradient-to-br from-blue-50 to-blue-100/60 border border-blue-200 rounded-2xl text-center shadow-sm">
                    <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-1">Estimation du devis</span>
                    <h3 className="text-4xl font-extrabold text-primary mb-1">{price.toLocaleString('fr-FR')} €</h3>
                    <p className="text-[11px] text-blue-400 font-medium">Calculé en temps réel sur la base de vos critères</p>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button type="button" onClick={handleBack} className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all cursor-pointer">
                    Retour
                  </button>
                  <button type="submit" disabled={loading} className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-primary-hover disabled:opacity-60 transition-all flex items-center gap-2 cursor-pointer">
                    {loading ? (
                      <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Validation...</>
                    ) : <>Valider la demande <Check size={16} strokeWidth={3} /></>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebNewQuote;
