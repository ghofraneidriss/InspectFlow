import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/ui/Badge';
import { FileText, Clock, CheckCircle, Zap, Shield, Flame, Building2, ChevronRight, Plus, TrendingUp } from 'lucide-react';

const getTypeIcon = (type) => {
  switch (type) {
    case 'electric': return <Zap size={16} className="text-blue-500" />;
    case 'building': return <Building2 size={16} className="text-orange-500" />;
    case 'fire': return <Flame size={16} className="text-red-500" />;
    case 'security': return <Shield size={16} className="text-purple-500" />;
    default: return <FileText size={16} className="text-slate-500" />;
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

const WebDashboard = () => {
  const navigate = useNavigate();
  const { quotes, user } = useApp();

  const totalCount = quotes.length + 14;
  const pendingCount = quotes.filter(q => q.status === 'pending').length + 3;
  const validatedCount = quotes.filter(q => q.status === 'validated').length + 12;

  const stats = [
    { label: 'Total devis', value: totalCount, sub: '+3 ce mois', icon: FileText, bg: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'En attente', value: pendingCount, sub: 'À valider', icon: Clock, bg: 'bg-amber-50', iconColor: 'text-amber-500' },
    { label: 'Validés', value: validatedCount, sub: 'Terminés', icon: CheckCircle, bg: 'bg-green-50', iconColor: 'text-green-600' },
    { label: 'Chiffre d\'affaires', value: `${quotes.reduce((a, q) => a + q.price, 0 + 45000).toLocaleString('fr-FR')} €`, sub: 'Cumulé', icon: TrendingUp, bg: 'bg-purple-50', iconColor: 'text-purple-600' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Bonjour, {user?.name?.split(' ')[0]} 🤝
        </h1>
        <p className="text-slate-500 text-sm mt-1">Voici un aperçu de votre activité récente.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {stats.map(({ label, value, sub, icon: Icon, bg, iconColor }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col gap-3 card-hover">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
              <Icon size={20} className={iconColor} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
              <h3 className="text-2xl font-extrabold text-slate-900 leading-tight mt-0.5">{value}</h3>
              <span className="text-[11px] text-green-600 font-semibold">{sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main content: Recent quotes + CTA */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Quotes Table */}
        <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800">Derniers devis</h3>
            <button
              onClick={() => navigate('/my-quotes')}
              className="text-xs text-primary font-bold flex items-center gap-1 hover:underline cursor-pointer"
            >
              Voir tous <ChevronRight size={13} />
            </button>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Référence</th>
                <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client</th>
                <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Statut</th>
                <th className="px-6 py-3 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Montant</th>
              </tr>
            </thead>
            <tbody>
              {quotes.slice(0, 5).map((item) => (
                <tr
                  key={item.id}
                  onClick={() => navigate(`/quote/${item.id}`)}
                  className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/70 cursor-pointer transition-colors group"
                >
                  <td className="px-6 py-3.5">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-primary transition-colors">{item.id}</span>
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                        {getTypeIcon(item.type)}
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{getTypeNameFr(item.type)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="text-xs font-semibold text-slate-700 truncate block max-w-[130px]">{item.clientName}</span>
                    <span className="text-[10px] text-slate-400">{new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                  </td>
                  <td className="px-6 py-3.5">{getStatusBadge(item.status)}</td>
                  <td className="px-6 py-3.5 text-right">
                    <span className="text-sm font-extrabold text-slate-900">{item.price.toLocaleString('fr-FR')} €</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Column: CTA + Quick Stats */}
        <div className="flex flex-col gap-5">
          {/* New Quote CTA Card */}
          <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-lg shadow-blue-500/20">
            <div className="absolute top-[-20px] right-[-20px] w-32 h-32 rounded-full bg-white/5" />
            <div className="absolute bottom-[-30px] left-[-10px] w-24 h-24 rounded-full bg-white/5" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                <Plus size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-base font-extrabold mb-1.5">Nouvelle demande</h3>
              <p className="text-blue-100 text-xs mb-5 leading-relaxed">
                Obtenez un devis certifié en quelques minutes.
              </p>
              <button
                onClick={() => navigate('/new-quote')}
                className="w-full py-2.5 rounded-xl bg-white text-primary font-bold text-sm hover:bg-blue-50 transition-colors cursor-pointer"
              >
                Commencer
              </button>
            </div>
          </div>

          {/* Status Breakdown */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Répartition</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Validés', count: validatedCount, total: totalCount, color: 'bg-green-500' },
                { label: 'En attente', count: pendingCount, total: totalCount, color: 'bg-amber-400' },
                { label: 'Refusés', count: quotes.filter(q => q.status === 'rejected').length, total: totalCount, color: 'bg-red-400' },
              ].map(({ label, count, total, color }) => (
                <div key={label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-slate-600">{label}</span>
                    <span className="text-xs font-bold text-slate-800">{count}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`${color} h-full rounded-full transition-all duration-700`}
                      style={{ width: `${Math.round((count / total) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebDashboard;
