import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/ui/Badge';
import { Zap, Shield, Flame, Building2, FileText, Calendar, MapPin, User, CheckCircle2, AlertCircle, Clock, Download, FileCheck, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';

const getTypeIcon = (type, size = 22) => {
  switch (type) {
    case 'electric': return <Zap size={size} className="text-blue-600" />;
    case 'building': return <Building2 size={size} className="text-orange-600" />;
    case 'fire': return <Flame size={size} className="text-red-600" />;
    case 'security': return <Shield size={size} className="text-purple-600" />;
    default: return <FileText size={size} className="text-slate-600" />;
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

const WebQuoteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quotes } = useApp();

  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const quote = quotes.find(q => q.id === id);

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setDownloadSuccess(false);
    try {
      const res = await fetch('http://localhost:5000/api/reports/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: quote.id, title: quote.title, clientName: quote.clientName,
          clientContact: quote.clientContact, address: quote.address, date: quote.date,
          price: quote.price, type: quote.type, status: quote.status,
        }),
      });
      if (!res.ok) throw new Error('Erreur serveur');
      const data = await res.json();
      const link = document.createElement('a');
      link.href = `http://localhost:5000/api/reports/download/${data.fileName}`;
      link.download = data.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      alert('Erreur lors de la génération du PDF. Vérifiez que le serveur est lancé.');
    } finally {
      setDownloading(false);
    }
  };

  if (!quote) {
    return (
      <div className="max-w-xl mx-auto flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle size={52} className="text-red-400 mb-4" />
        <h3 className="text-lg font-bold text-slate-800">Devis non existant</h3>
        <p className="text-slate-500 text-sm mt-1 mb-6">Cette référence n'existe pas ou a été supprimée.</p>
        <button onClick={() => navigate('/dashboard')} className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold cursor-pointer hover:bg-primary-hover">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-slate-500 font-semibold hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronLeft size={16} /> Retour
        </button>
        <span className="text-slate-300">/</span>
        <span className="text-sm font-bold text-slate-800">{quote.id}</span>
        <span className="ml-1">{getStatusBadge(quote.status)}</span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* ── Left Column: Quote Info ── */}
        <div className="flex flex-col gap-5">
          {/* Main card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Référence</span>
                <span className="text-base font-extrabold text-slate-800">{quote.id}</span>
              </div>
              {getStatusBadge(quote.status)}
            </div>

            {/* Type */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner">
                {getTypeIcon(quote.type)}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">{quote.title}</h3>
                <p className="text-xs text-slate-400 font-semibold">{getTypeNameFr(quote.type)}</p>
              </div>
            </div>

            {/* Price */}
            <div className="mb-5 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-4 border border-blue-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-blue-400 block mb-0.5">Montant total</span>
                <span className="text-2xl font-extrabold text-primary">{quote.price.toLocaleString('fr-FR')} €</span>
              </div>
              <FileText size={32} className="text-blue-200" />
            </div>

            {/* Meta */}
            <div className="flex flex-col gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <User size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-400 font-semibold">Client : </span>
                  <span className="font-bold text-slate-700">{quote.clientName}</span>
                  <span className="text-[10px] text-slate-400 block">({quote.clientContact})</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-400 font-semibold">Adresse : </span>
                  <span className="font-bold text-slate-700">{quote.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-slate-400 font-semibold">Date programmée : </span>
                  <span className="font-bold text-slate-700">
                    {new Date(quote.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Characteristics */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Caractéristiques</h4>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Superficie', value: `${quote.details?.areaSize || 150} m²` },
                { label: 'Pièces', value: quote.details?.rooms || 5 },
                { label: 'Complexité', value: quote.details?.complexity === 'low' ? 'Faible' : quote.details?.complexity === 'high' ? 'Élevée' : 'Standard' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-center">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider mb-1">{label}</span>
                  <span className="text-sm font-extrabold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Column: Timeline + Download ── */}
        <div className="flex flex-col gap-5">
          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Suivi du devis</h4>
            <div className="relative pl-6 border-l-2 border-slate-100 flex flex-col gap-8">
              {quote.timeline.map((timelineStep, idx) => {
                const isLast = idx === quote.timeline.length - 1;
                let stepStatus = 'upcoming';
                if (timelineStep.done) {
                  stepStatus = (isLast && quote.status === 'rejected') ? 'failed' : 'done';
                }
                return (
                  <div key={idx} className="relative">
                    <div className={clsx(
                      'absolute -left-[31px] top-0 w-4 h-4 rounded-full flex items-center justify-center border-2 bg-white',
                      stepStatus === 'done' && 'border-green-500 bg-green-50',
                      stepStatus === 'failed' && 'border-red-500 bg-red-50',
                      stepStatus === 'upcoming' && 'border-slate-200'
                    )}>
                      {stepStatus === 'done' && <CheckCircle2 size={10} className="text-green-500" />}
                      {stepStatus === 'failed' && <AlertCircle size={10} className="text-red-500" />}
                      {stepStatus === 'upcoming' && <Clock size={10} className="text-slate-300" />}
                    </div>
                    <div>
                      <h5 className={clsx(
                        'text-xs font-bold',
                        stepStatus === 'done' && 'text-slate-800',
                        stepStatus === 'failed' && 'text-red-500',
                        stepStatus === 'upcoming' && 'text-slate-400'
                      )}>
                        {timelineStep.label}
                      </h5>
                      <span className="text-[10px] text-slate-400 font-medium">{timelineStep.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Download */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Documents</h4>
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className={clsx(
                'w-full py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:scale-95',
                downloadSuccess
                  ? 'bg-green-600 text-white shadow-green-500/20'
                  : 'bg-primary text-white shadow-blue-500/20 hover:bg-primary-hover disabled:opacity-60'
              )}
            >
              {downloading ? (
                <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Génération...</>
              ) : downloadSuccess ? (
                <><FileCheck size={18} /> Devis Téléchargé !</>
              ) : (
                <><Download size={18} /> Télécharger le PDF</>
              )}
            </button>
            {downloadSuccess && (
              <p className="text-[10px] text-green-600 font-bold text-center mt-2 animate-pulse">Le document PDF a été enregistré avec succès !</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebQuoteDetail;
