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

  const [quotes, setQuotes] = useState([]);

  const API_URL = 'http://localhost:5000/api';

  const fetchQuotes = async (token) => {
    try {
      const res = await fetch(`${API_URL}/quotes`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        // Map backend format to frontend format
        const formattedQuotes = data.map(q => {
          let type = 'electric';
          if (q.typeInspection === 'BATIMENT') type = 'building';
          if (q.typeInspection === 'INCENDIE') type = 'fire';
          if (q.typeInspection === 'SECURITE') type = 'security';

          let status = 'pending';
          if (q.statut === 'VALIDE') status = 'validated';
          if (q.statut === 'REFUSE') status = 'rejected';

          return {
            id: q.reference,
            type,
            title: getQuoteTitle(type),
            price: q.prixEstime,
            status,
            date: new Date(q.createdAt).toISOString().split('T')[0],
            address: q.adresse,
            clientName: "Ma demande", // Or fetch from user profile if needed
            clientContact: "",
            details: { description: q.description },
            timeline: [
              { label: "Demande créée", date: new Date(q.createdAt).toLocaleDateString('fr-FR'), done: true },
              { label: "En cours de traitement", date: status === 'pending' ? "En cours" : new Date(q.updatedAt).toLocaleDateString('fr-FR'), done: status !== 'pending' },
              { label: "Devis validé", date: status === 'validated' ? new Date(q.updatedAt).toLocaleDateString('fr-FR') : "En attente", done: status === 'validated' }
            ]
          };
        });
        setQuotes(formattedQuotes);
      }
    } catch (err) {
      console.error("Failed to fetch quotes:", err);
    }
  };

  useEffect(() => {
    if (user && user.token) {
      fetchQuotes(user.token);
    } else {
      setQuotes([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('inspectflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('inspectflow_user');
    }
  }, [user]);

  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse: password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur de connexion');

    const formatted = {
      name: data.nomEntreprise,
      contact: (data.nomResponsable || data.nomEntreprise).split(' ').map(n => n[0]).join('').toUpperCase(),
      role: 'Responsable',
      email: data.email,
      phone: data.telephone || '',
      token: data.token
    };
    setUser(formatted);
    return formatted;
  };

  const register = async (companyData) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nomEntreprise:   companyData.companyName,
        nomResponsable:  companyData.managerName,
        email:           companyData.email,
        telephone:       companyData.phone,
        motDePasse:      companyData.password
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur lors de l\'inscription');

    const formatted = {
      name: data.nomEntreprise,
      contact: (data.nomResponsable || data.nomEntreprise).split(' ').map(n => n[0]).join('').toUpperCase(),
      role: 'Responsable',
      email: data.email,
      phone: data.telephone || '',
      token: data.token
    };
    setUser(formatted);
    return formatted;
  };

  const logout = () => {
    setUser(null);
  };

  const addQuote = async (quoteData) => {
    if (!user || !user.token) throw new Error('Utilisateur non authentifié');

    let typeInspection = 'ELECTRIQUE';
    if (quoteData.type === 'building') typeInspection = 'BATIMENT';
    if (quoteData.type === 'fire') typeInspection = 'INCENDIE';
    if (quoteData.type === 'security') typeInspection = 'SECURITE';

    const res = await fetch(`${API_URL}/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify({
        typeInspection,
        adresse: quoteData.address || "Adresse non spécifiée",
        dateSouhaitee: quoteData.date || new Date().toISOString(),
        description: JSON.stringify(quoteData.details || {}),
        prixEstime: quoteData.price || 0
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur lors de la création du devis');

    // Refresh quotes to get the newly created one
    await fetchQuotes(user.token);
    
    return data;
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
