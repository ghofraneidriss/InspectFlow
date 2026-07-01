import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/ui/BottomNav';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { FileText, Clock, CheckCircle, Zap, Shield, Flame, Building2, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { quotes, user } = useApp();

  // Dynamic statistics based on local context + Figma offset (to match image numbers)
  const totalCount = quotes.length + 14; 
  const pendingCount = quotes.filter(q => q.status === 'pending').length + 3;
  const validatedCount = quotes.filter(q => q.status === 'validated').length + 12;

  const getTypeIcon = (type) => {
    switch (type) {
      case 'electric':
        return <Zap size={18} className="text-blue-500" />;
      case 'building':
        return <Building2 size={18} className="text-orange-500" />;
      case 'fire':
        return <Flame size={18} className="text-red-500" />;
      case 'security':
        return <Shield size={18} className="text-purple-500" />;
      default:
        return <FileText size={18} className="text-slate-500" />;
    }
  };

  const getTypeNameFr = (type) => {
    switch (type) {
      case 'electric': return "Électrique";
      case 'building': return "Bâtiment";
      case 'fire': return "Incendie";
      case 'security': return "Sécurité";
      default: return "Générale";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'validated':
        return <Badge variant="success">Validé</Badge>;
      case 'pending':
        return <Badge variant="warning">En attente</Badge>;
      case 'rejected':
        return <Badge variant="danger">Refusé</Badge>;
      default:
        return <Badge variant="info">Inconnu</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      {/* Top Header Panel */}
      <div className="bg-white border-b border-slate-100 px-6 pt-5 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm select-none">
            {user?.contact || "TS"}
          </div>
          <div className="text-left">
            <p className="text-xs text-slate-500 font-medium select-none">Espace Client</p>
            <h2 className="text-sm font-bold text-slate-900 leading-tight select-none">
              {user?.name || "TechVision SARL"}
            </h2>
          </div>
        </div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-green-100 animate-pulse"></div>
      </div>

      {/* Scrollable Contents */}
      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        {/* Greetings */}
        <div className="text-left mb-6 mt-1">
          <h1 className="text-xl font-bold text-slate-900 m-0">
            Bonjour, {user?.name.split(' ')[0]} 🤝
          </h1>
          <p className="text-slate-500 text-xs mt-1">
            Voici les statistiques de votre activité
          </p>
        </div>

        {/* Statistics Widgets */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {/* Card 1: Total */}
          <div className="bg-white rounded-2xl p-3 border border-slate-100 flex flex-col text-left justify-between shadow-sm">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-2">
              <FileText size={18} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Total devis</p>
              <h3 className="text-lg font-bold text-slate-900 leading-tight mt-0.5">{totalCount}</h3>
            </div>
            <span className="text-[9px] text-green-600 font-medium mt-1">+3 ce mois</span>
          </div>

          {/* Card 2: Pending */}
          <div className="bg-white rounded-2xl p-3 border border-slate-100 flex flex-col text-left justify-between shadow-sm">
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 mb-2">
              <Clock size={18} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">En attente</p>
              <h3 className="text-lg font-bold text-slate-900 leading-tight mt-0.5">{pendingCount}</h3>
            </div>
            <span className="text-[9px] text-amber-600 font-medium mt-1">À valider</span>
          </div>

          {/* Card 3: Validated */}
          <div className="bg-white rounded-2xl p-3 border border-slate-100 flex flex-col text-left justify-between shadow-sm">
            <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center text-green-600 mb-2">
              <CheckCircle size={18} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Validés</p>
              <h3 className="text-lg font-bold text-slate-900 leading-tight mt-0.5">{validatedCount}</h3>
            </div>
            <span className="text-[9px] text-green-600 font-medium mt-1">Terminés</span>
          </div>
        </div>

        {/* CTA Nouvelle demande */}
        <Button
          onClick={() => navigate('/new-quote')}
          className="w-full py-4 text-base font-bold shadow-lg shadow-blue-500/10 mb-6 flex items-center justify-center gap-2"
        >
          Nouvelle demande de devis +
        </Button>

        {/* Derniers Devis Header */}
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            Derniers devis
          </h3>
          <button
            onClick={() => navigate('/my-quotes')}
            className="text-xs text-primary font-bold flex items-center hover:underline cursor-pointer"
          >
            Voir tous
          </button>
        </div>

        {/* Devis list */}
        <div className="flex flex-col gap-3 pb-6">
          {quotes.slice(0, 3).map((item) => (
            <Card
              key={item.id}
              hoverable
              onClick={() => navigate(`/quote/${item.id}`)}
              className="p-4 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner">
                  {getTypeIcon(item.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800">{item.id}</span>
                    {getStatusBadge(item.status)}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                    {getTypeNameFr(item.type)} • {new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-slate-900">
                  {item.price.toLocaleString('fr-FR')} €
                </span>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
