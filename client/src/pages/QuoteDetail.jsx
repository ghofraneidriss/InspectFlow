import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/ui/Header';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Zap, Shield, Flame, Building2, FileText, Calendar, MapPin, User, CheckCircle2, AlertCircle, Clock, Download, FileCheck } from 'lucide-react';
import { clsx } from 'clsx';

const QuoteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quotes } = useApp();

  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const quote = quotes.find(q => q.id === id);

  if (!quote) {
    return (
      <div className="h-full flex flex-col bg-bg-gray">
        <Header title="Détail introuvable" showBack={true} onBack={() => navigate('/dashboard')} />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle size={48} className="text-red-500 mb-3" />
          <h3 className="text-lg font-bold text-slate-800">Devis non existant</h3>
          <p className="text-slate-500 text-sm mt-1 mb-6">Cette référence n'existe pas ou a été supprimée.</p>
          <Button onClick={() => navigate('/dashboard')} size="sm">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'electric':
        return <Zap size={22} className="text-blue-600" />;
      case 'building':
        return <Building2 size={22} className="text-orange-600" />;
      case 'fire':
        return <Flame size={22} className="text-red-600" />;
      case 'security':
        return <Shield size={22} className="text-purple-600" />;
      default:
        return <FileText size={22} className="text-slate-600" />;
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

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setDownloadSuccess(false);

    try {
      // 1. Ask the server to generate the PDF
      const res = await fetch('http://localhost:5000/api/reports/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference:     quote.id,
          title:         quote.title,
          clientName:    quote.clientName,
          clientContact: quote.clientContact,
          address:       quote.address,
          date:          quote.date,
          price:         quote.price,
          type:          quote.type,
          status:        quote.status,
        }),
      });

      if (!res.ok) throw new Error('Erreur serveur');

      const data = await res.json();

      // 2. Trigger browser download
      const link = document.createElement('a');
      link.href = `http://localhost:5000/api/reports/download/${data.fileName}`;
      link.download = data.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('PDF download error:', err);
      alert('Erreur lors de la génération du PDF. Vérifiez que le serveur est lancé.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-bg-gray">
      <Header title="Détail du devis" showBack={true} onBack={() => navigate(-1)} />

      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        {/* Core Devis Card Info */}
        <Card className="mb-4 text-left p-5 select-none relative overflow-hidden">
          {/* Header ID & Status */}
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Référence</span>
              <span className="text-sm font-extrabold text-slate-800">{quote.id}</span>
            </div>
            <div>
              {getStatusBadge(quote.status)}
            </div>
          </div>

          {/* Type Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner">
              {getTypeIcon(quote.type)}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">{quote.title}</h3>
              <p className="text-[11px] text-slate-400 font-semibold">{getTypeNameFr(quote.type)}</p>
            </div>
          </div>

          {/* Pricing display */}
          <div className="mb-4 bg-slate-50/70 rounded-xl p-3 border border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Montant total</span>
            <span className="text-lg font-extrabold text-slate-900">
              {quote.price.toLocaleString('fr-FR')} €
            </span>
          </div>

          {/* Inspection Metadata Grid */}
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="flex items-start gap-2">
              <User size={15} className="text-slate-400 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-400 mr-1.5">Client:</span>
                <span className="font-bold text-slate-700">{quote.clientName}</span>
                <span className="text-[10px] text-slate-400 block font-medium">({quote.clientContact})</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={15} className="text-slate-400 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-400 mr-1.5">Adresse:</span>
                <span className="font-bold text-slate-700">{quote.address}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar size={15} className="text-slate-400 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-400 mr-1.5">Date programmée:</span>
                <span className="font-bold text-slate-700">
                  {new Date(quote.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Inspection Parameters Specs Card */}
        <Card className="mb-4 text-left p-4 select-none">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Caractéristiques</h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-100 text-center">
              <span className="text-[9px] font-semibold text-slate-400 block uppercase">Superficie</span>
              <span className="text-xs font-extrabold text-slate-800">{quote.details?.areaSize || 150} m²</span>
            </div>
            <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-100 text-center">
              <span className="text-[9px] font-semibold text-slate-400 block uppercase">Pièces</span>
              <span className="text-xs font-extrabold text-slate-800">{quote.details?.rooms || 5}</span>
            </div>
            <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-100 text-center">
              <span className="text-[9px] font-semibold text-slate-400 block uppercase">Complexité</span>
              <span className="text-xs font-extrabold text-slate-800 capitalize">
                {quote.details?.complexity === 'low' ? 'Faible' : quote.details?.complexity === 'high' ? 'Élevée' : 'Standard'}
              </span>
            </div>
          </div>
        </Card>

        {/* Status Timeline */}
        <Card className="mb-6 text-left p-5 select-none">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Suivi du devis</h4>
          
          <div className="flex flex-col relative pl-6 border-l-2 border-slate-100 gap-6">
            {quote.timeline.map((step, idx) => {
              const isLast = idx === quote.timeline.length - 1;
              let stepStatus = 'upcoming'; // done, current, upcoming, failed

              if (step.done) {
                if (isLast && quote.status === 'rejected') {
                  stepStatus = 'failed';
                } else {
                  stepStatus = 'done';
                }
              } else {
                stepStatus = 'upcoming';
              }

              return (
                <div key={idx} className="relative text-left">
                  {/* Timeline Bullet Point */}
                  <div className={clsx(
                    "absolute -left-[31px] top-0 w-4 h-4 rounded-full flex items-center justify-center border-2 bg-white",
                    stepStatus === 'done' && "border-green-500 bg-green-50 text-green-500",
                    stepStatus === 'failed' && "border-red-500 bg-red-50 text-red-500",
                    stepStatus === 'upcoming' && "border-slate-200 text-slate-300"
                  )}>
                    {stepStatus === 'done' && <CheckCircle2 size={10} className="fill-green-50" />}
                    {stepStatus === 'failed' && <AlertCircle size={10} className="fill-red-50" />}
                    {stepStatus === 'upcoming' && <Clock size={10} />}
                  </div>

                  {/* Step details */}
                  <div>
                    <h5 className={clsx(
                      "text-xs font-bold",
                      stepStatus === 'done' && "text-slate-800",
                      stepStatus === 'failed' && "text-red-500",
                      stepStatus === 'upcoming' && "text-slate-400"
                    )}>
                      {step.label}
                    </h5>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {step.date}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Action Button: Download PDF */}
        <div className="pb-6">
          <Button
            onClick={handleDownloadPDF}
            loading={downloading}
            variant={downloadSuccess ? 'secondary' : 'primary'}
            className={clsx(
              "w-full py-4 text-base font-bold shadow-lg transition-all flex items-center justify-center gap-2",
              downloadSuccess && "bg-green-600 text-white hover:bg-green-600 focus:ring-green-500 cursor-default"
            )}
          >
            {downloadSuccess ? (
              <>
                <FileCheck size={20} />
                Devis Téléchargé !
              </>
            ) : (
              <>
                <Download size={20} />
                Télécharger PDF
              </>
            )}
          </Button>
          {downloadSuccess && (
            <p className="text-[10px] text-green-600 font-bold text-center mt-2 animate-pulse">
              Le document PDF a été enregistré avec succès !
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteDetail;
