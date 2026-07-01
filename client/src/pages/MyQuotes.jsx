import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/ui/BottomNav';
import Header from '../components/ui/Header';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import { Search, Zap, Shield, Flame, Building2, FileText, ChevronRight, Filter } from 'lucide-react';
import { clsx } from 'clsx';

const MyQuotes = () => {
  const navigate = useNavigate();
  const { quotes } = useApp();

  const [activeTab, setActiveTab] = useState('all'); // all, pending, validated, rejected
  const [searchQuery, setSearchQuery] = useState('');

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

  // Filter logic
  const filteredQuotes = quotes.filter(item => {
    // 1. Filter by Tab
    if (activeTab === 'pending' && item.status !== 'pending') return false;
    if (activeTab === 'validated' && item.status !== 'validated') return false;
    if (activeTab === 'rejected' && item.status !== 'rejected') return false;

    // 2. Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchId = item.id.toLowerCase().includes(q);
      const matchClient = item.clientName.toLowerCase().includes(q);
      const matchType = getTypeNameFr(item.type).toLowerCase().includes(q);
      return matchId || matchClient || matchType;
    }

    return true;
  });

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      <Header title="Mes devis" showBack={false} />

      {/* Search & Filter Header */}
      <div className="bg-white px-5 pt-3 pb-2 border-b border-slate-100 flex flex-col gap-2 select-none">
        {/* Search Input */}
        <div className="relative flex items-center">
          <div className="absolute left-3.5 text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Rechercher une référence, un client..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 text-slate-900 border border-slate-200/80 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-50/50 transition-all"
          />
        </div>

        {/* Horizontal Status Filter Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 -mx-5 px-5">
          <button
            onClick={() => setActiveTab('all')}
            className={clsx(
              "px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border",
              activeTab === 'all'
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}
          >
            Tous ({quotes.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={clsx(
              "px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border",
              activeTab === 'pending'
                ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}
          >
            En attente ({quotes.filter(q => q.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('validated')}
            className={clsx(
              "px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border",
              activeTab === 'validated'
                ? "bg-green-600 text-white border-green-600 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}
          >
            Validés ({quotes.filter(q => q.status === 'validated').length})
          </button>
          <button
            onClick={() => setActiveTab('rejected')}
            className={clsx(
              "px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border",
              activeTab === 'rejected'
                ? "bg-red-500 text-white border-red-500 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            )}
          >
            Refusés ({quotes.filter(q => q.status === 'rejected').length})
          </button>
        </div>
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        {filteredQuotes.length > 0 ? (
          <div className="flex flex-col gap-3 pb-6">
            {filteredQuotes.map((item) => (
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
                    <h4 className="text-xs font-bold text-slate-700 mt-1 truncate max-w-[170px]">
                      {item.clientName}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                      {getTypeNameFr(item.type)} • {new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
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
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 select-none">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-base font-bold text-slate-800">Aucun devis trouvé</h3>
            <p className="text-slate-400 text-xs mt-1 max-w-[200px]">
              Ajustez vos filtres ou effectuez une autre recherche.
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default MyQuotes;
