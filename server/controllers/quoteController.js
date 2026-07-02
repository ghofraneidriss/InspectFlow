const { QuoteRequest } = require("../models");

// @desc    Create a new quote request
// @route   POST /api/quotes
// @access  Private
const createQuote = async (req, res) => {
  try {
    const { typeInspection, adresse, dateSouhaitee, description, prixEstime, reference } = req.body;

    // Optional: Validation can be added here
    if (!typeInspection || !adresse || !dateSouhaitee) {
      return res.status(400).json({ message: "Veuillez remplir les champs obligatoires (Type, Adresse, Date)" });
    }

    const quote = await QuoteRequest.create({
      reference: reference || `DEV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      typeInspection,
      adresse,
      dateSouhaitee,
      description,
      prixEstime,
      UserId: req.user.id
    });

    res.status(201).json(quote);
  } catch (error) {
    console.error("Error creating quote:", error);
    res.status(500).json({ message: "Erreur serveur lors de la création du devis" });
  }
};

// @desc    Get all quote requests for the logged-in user
// @route   GET /api/quotes
// @access  Private
const getQuotes = async (req, res) => {
  try {
    const quotes = await QuoteRequest.findAll({
      where: { UserId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json(quotes);
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({ message: "Erreur serveur lors de la récupération des devis" });
  }
};

module.exports = {
  createQuote,
  getQuotes
};
