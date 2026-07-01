const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "inspectflow_secret", {
    expiresIn: "30d"
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { nomEntreprise, nomResponsable, email, telephone, motDePasse } = req.body;

    // Control/validation de saisie
    if (!nomEntreprise || !nomResponsable || !email || !motDePasse) {
      return res.status(400).json({ message: "Veuillez remplir tous les champs obligatoires (Entreprise, Responsable, Email, Mot de passe)" });
    }

    if (motDePasse.length < 6) {
      return res.status(400).json({ message: "Le mot de passe doit faire au moins 6 caractères" });
    }

    // Check if user exists
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: "Cette adresse email est déjà enregistrée" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    // Create user
    const user = await User.create({
      nomEntreprise,
      nomResponsable,
      email,
      telephone,
      motDePasse: hashedPassword
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        nomEntreprise: user.nomEntreprise,
        nomResponsable: user.nomResponsable,
        email: user.email,
        telephone: user.telephone,
        token: generateToken(user.id)
      });
    } else {
      res.status(400).json({ message: "Données utilisateur invalides" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur lors de l'inscription" });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // Control/validation de saisie
    if (!email || !motDePasse) {
      return res.status(400).json({ message: "Veuillez saisir votre email et mot de passe" });
    }

    // Check for user email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    // Verify password
    const isMatch = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!isMatch) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    res.json({
      id: user.id,
      nomEntreprise: user.nomEntreprise,
      nomResponsable: user.nomResponsable,
      email: user.email,
      telephone: user.telephone,
      token: generateToken(user.id)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur lors de la connexion" });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    // req.user has already been loaded in middleware
    res.json(req.user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur lors de la récupération du profil" });
  }
};

module.exports = {
  register,
  login,
  getProfile
};
