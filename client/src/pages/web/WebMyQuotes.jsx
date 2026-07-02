import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/ui/Badge';
import { Search, Zap, Shield, Flame, Building2, FileText, ChevronRight, Plus } from 'lucide-react';
import { clsx } from 'clsx';

const getTypeIcon = (type) => {
  switch (type) {
    case 'electric': return <Zap size={15} className="text-blue-500" />;
    case 'building': return <Building2 size={15} className="text-orange-500" />;
    case 'fire': return <Flame size={15} className="text-red-500" />;
    case 'security': return <Shield size={15} className="text-purple-500" />;
    default: return <FileText size={15} className="text-slate-500" />;
  }
};

const getTypeNameFr = (type) => {
  switch (type) {
    case 'electric': return 'Électrique';
    case 'building': return 'Bâtiment';
    case 'fire': return 'Incendie';
    case 'security': return 'Sécurité';
    default: return 'Générale';
  }
};

const getStatusBadge = (status) => {
  switch (status) {
    case 'validated': return <Badge variant="success">Validé</Badge>;
    case 'pending': return <Badge variant="warning">En attente</Badge>;
    case 'rejected': return <Badge variant="danger">Refusé</Badge>;
    default: return <Badge variant="info">Inconnu</Badge>;
  }
};

const TABS = [
  { key: 'all', label: 'Tous' },
  { key: 'pending', label: 'En attente', activeClass: 'bg-amber-500 text-white border-amber-500' },
  { key: 'validated', label: 'Validés', activeClass: 'bg-green-600 text-white border-green-600' },
  { key: 'rejected', label: 'Refusés', activeClass: 'bg-red-500 text-white border-red-500' },
];

const WebMyQuotes = () => {
  const navigate = useNavigate();
  const { quotes } = useApp();

  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const tabCount = (key) => key === 'all' ? quotes.length : quotes.filter(q => q.status === key).length;

  const filteredQuotes = quotes
    .filter(item => {
      if (activeTab !== 'all' && item.status !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.id.toLowerCase().includes(q) || item.clientName.toLowerCase().includes(q) || getTypeNameFr(item.type).toLowerCase().includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      let valA, valB;
      if (sortField === 'date') { valA = new Date(a.date); valB = new Date(b.date); }
      else if (sortField === 'price') { valA = a.price; valB = b.price; }
      else if (sortField === 'id') { valA = a.id; valB = b.id; }
      else { valA = a.clientName; valB = b.clientName; }
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const SortIcon = ({ field }) => (
    <span className={clsx('ml-1 text-[10px]', sortField === field ? 'text-primary' : 'text-slate-300')}>
      {sortField === field ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  );

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Mes devis</h1>
          <p className="text-slate-500 text-sm mt-1">{filteredQuotes.length} devis trouvé{filteredQuotes.length > 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => navigate('/new-quote')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-primary-hover transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <Plus size={16} strokeWidth={2.5} />
          Nouvelle demande
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-5 flex items-center justify-between gap-4 flex-wrap">
        {/* Search */}
        <div className="relative flex items-center flex-1 min-w-[240px]">
          <Search size={16} className="absolute left-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher une référence, un client..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {TABS.map(({ key, label, activeClass }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={clsx(
                'px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap',
                activeTab === key
                  ? (activeClass || 'bg-primary text-white border-primary shadow-sm')
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              )}
            >
              {label} ({tabCount(key)})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredQuotes.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-3.5 text-left">
                  <button onClick={() => toggleSort('id')} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center cursor-pointer hover:text-slate-600">
                    Référence <SortIcon field="id" />
                  </button>
                </th>
                <th className="px-6 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-3.5 text-left">
                  <button onClick={() => toggleSort('client')} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center cursor-pointer hover:text-slate-600">
                    Client <SortIcon field="client" />
                  </button>
                </th>
                <th className="px-6 py-3.5 text-left">
                  <button onClick={() => toggleSort('date')} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center cursor-pointer hover:text-slate-600">
                    Date <SortIcon field="date" />
                  </button>
                </th>
                <th className="px-6 py-3.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Statut</th>
                <th className="px-6 py-3.5 text-right">
                  <button onClick={() => toggleSort('price')} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center ml-auto cursor-pointer hover:text-slate-600">
                    Montant <SortIcon field="price" />
                  </button>
                </th>
                <th className="px-6 py-3.5 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuotes.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/70 cursor-pointer transition-colors group"
                  onClick={() => navigate(`/quote/${item.id}`)}
                >
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-primary transition-colors">{item.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                        {getTypeIcon(item.type)}
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{getTypeNameFr(item.type)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-slate-800 truncate max-w-[150px]">{item.clientName}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{item.clientContact}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-semibold text-slate-600">
                      {new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-extrabold text-slate-900">{item.price.toLocaleString('fr-FR')} €</span>
                  </td>
                  <td className="px-6 py-4 text-center" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => navigate(`/quote/${item.id}`)}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 hover:border-primary hover:text-primary hover:bg-blue-50 transition-all cursor-pointer flex items-center gap-1 mx-auto"
                    >
                      Voir <ChevronRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-base font-bold text-slate-800">Aucun devis trouvé</h3>
            <p className="text-slate-400 text-xs mt-1 max-w-xs">Ajustez vos filtres ou effectuez une autre recherche.</p>
            <button
              onClick={() => navigate('/new-quote')}
              className="mt-5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-hover transition-all cursor-pointer"
            >
              Créer un devis
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebMyQuotes;
