import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('inspectflow_user');
    return saved ? JSON.parse(saved) : {
      name: "TechVision SARL",
      contact: "TS",
      role: "Responsable",
      email: "contact@techvision.com",
      phone: "+33 6 12 34 56 78"
    };
  });

  const [quotes, setQuotes] = useState(() => {
    const saved = localStorage.getItem('inspectflow_quotes');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: "DEV-2024-001",
        type: "electric",
        title: "Inspection Électrique",
        price: 1020,
        status: "validated",
        date: "2026-06-12",
        address: "12 Rue de la Paix, Paris",
        clientName: "Boulangerie Durand",
        clientContact: "Jean Durand",
        details: {
          areaSize: 150,
          rooms: 5,
          criticalPoints: 2
        },
        timeline: [
          { label: "Demande créée", date: "12 Juin 2026", done: true },
          { label: "En cours de traitement", date: "13 Juin 2026", done: true },
          { label: "Devis validé", date: "15 Juin 2026", done: true }
        ]
      },
      {
        id: "DEV-2024-002",
        type: "building",
        title: "Inspection Bâtiment",
        price: 1280,
        status: "pending",
        date: "2026-06-18",
        address: "45 Avenue des Champs-Élysées, Paris",
        clientName: "Cabinet Latour",
        clientContact: "Sophie Latour",
        details: {
          areaSize: 320,
          rooms: 12,
          criticalPoints: 4
        },
        timeline: [
          { label: "Demande créée", date: "18 Juin 2026", done: true },
          { label: "En cours de traitement", date: "19 Juin 2026", done: true },
          { label: "Devis validé", date: "En attente", done: false }
        ]
      },
      {
        id: "DEV-2024-003",
        type: "security",
        title: "Contrôle Sécurité",
        price: 1200,
        status: "rejected",
        date: "2026-06-20",
        address: "78 Boulevard Saint-Germain, Paris",
        clientName: "Hôtel Rivoli",
        clientContact: "Marc Lambert",
        details: {
          areaSize: 500,
          rooms: 25,
          criticalPoints: 8
        },
        timeline: [
          { label: "Demande créée", date: "20 Juin 2026", done: true },
          { label: "En cours de traitement", date: "21 Juin 2026", done: true },
          { label: "Devis refusé", date: "22 Juin 2026", done: true }
        ]
      },
      {
        id: "DEV-2024-004",
        type: "fire",
        title: "Sécurité Incendie",
        price: 2700,
        status: "pending",
        date: "2026-06-25",
        address: "5 Rue du Faubourg Saint-Honoré, Paris",
        clientName: "Galerie d'Art Moderne",
        clientContact: "Helena Rostova",
        details: {
          areaSize: 600,
          rooms: 8,
          criticalPoints: 5
        },
        timeline: [
          { label: "Demande créée", date: "25 Juin 2026", done: true },
          { label: "En cours de traitement", date: "26 Juin 2026", done: true },
          { label: "Devis validé", date: "En attente", done: false }
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('inspectflow_quotes', JSON.stringify(quotes));
  }, [quotes]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('inspectflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('inspectflow_user');
    }
  }, [user]);

  const login = (email, password) => {
    // Simulated login, accepts anything or pre-filled user
    setUser({
      name: "TechVision SARL",
      contact: "TS",
      role: "Responsable",
      email: email || "contact@techvision.com",
      phone: "+33 6 12 34 56 78"
    });
    return true;
  };

  const register = (companyData) => {
    const formatted = {
      name: companyData.companyName,
      contact: companyData.managerName.split(' ').map(n => n[0]).join('').toUpperCase() || "TS",
      role: "Responsable",
      email: companyData.email,
      phone: companyData.phone
    };
    setUser(formatted);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const addQuote = (quoteData) => {
    const nextIdNum = quotes.length + 1;
    const formattedId = `DEV-2026-${String(nextIdNum).padStart(3, '0')}`;
    const newQuote = {
      id: formattedId,
      type: quoteData.type,
      title: getQuoteTitle(quoteData.type),
      price: quoteData.price,
      status: "pending",
      date: new Date().toISOString().split('T')[0],
      address: quoteData.address,
      clientName: quoteData.clientName,
      clientContact: quoteData.clientContact,
      details: quoteData.details || {},
      timeline: [
        { label: "Demande créée", date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }), done: true },
        { label: "En cours de traitement", date: "En cours", done: true },
        { label: "Devis validé", date: "En attente", done: false }
      ]
    };

    setQuotes(prev => [newQuote, ...prev]);
    return newQuote;
  };

  const getQuoteTitle = (type) => {
    switch (type) {
      case 'electric': return "Inspection Électrique";
      case 'building': return "Inspection Bâtiment";
      case 'fire': return "Sécurité Incendie";
      case 'security': return "Contrôle Sécurité";
      default: return "Inspection Générale";
    }
  };

  // Live price calculation based on parameters
  const calculateEstimate = (type, area, rooms, complexity = 'standard') => {
    let basePrice = 300;
    let factor = 1.0;

    switch (type) {
      case 'electric':
        basePrice = 450;
        factor = 1.2;
        break;
      case 'building':
        basePrice = 600;
        factor = 1.5;
        break;
      case 'fire':
        basePrice = 550;
        factor = 1.4;
        break;
      case 'security':
        basePrice = 400;
        factor = 1.1;
        break;
      default:
        break;
    }

    const areaCost = area * 1.5;
    const roomCost = rooms * 35;
    let complexityMultiplier = 1.0;
    if (complexity === 'high') complexityMultiplier = 1.3;
    if (complexity === 'low') complexityMultiplier = 0.85;

    const total = Math.round((basePrice + areaCost + roomCost) * factor * complexityMultiplier);
    return total;
  };

  return (
    <AppContext.Provider value={{
      user,
      quotes,
      login,
      register,
      logout,
      addQuote,
      calculateEstimate
    }}>
      {children}
    </AppContext.Provider>
  );
};
