const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

// Génération du JWT
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const {
      nomEntreprise,
      nomResponsable,
      email,
      telephone,
      motDePasse,
    } = req.body;

    // Validation
    if (!nomEntreprise || !nomResponsable || !email || !motDePasse) {
      return res.status(400).json({
        message:
          "Veuillez remplir tous les champs obligatoires (Entreprise, Responsable, Email, Mot de passe)",
      });
    }

    if (motDePasse.length < 6) {
      return res.status(400).json({
        message: "Le mot de passe doit contenir au moins 6 caractères",
      });
    }

    // Vérifier si l'utilisateur existe déjà
    const userExists = await User.findOne({
      where: { email },
    });

    if (userExists) {
      return res.status(400).json({
        message: "Cette adresse email est déjà utilisée",
      });
    }

    // Hash du mot de passe
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    // Création de l'utilisateur
    const user = await User.create({
      nomEntreprise,
      nomResponsable,
      email,
      telephone,
      motDePasse: hashedPassword,
    });

    return res.status(201).json({
      id: user.id,
      nomEntreprise: user.nomEntreprise,
      nomResponsable: user.nomResponsable,
      email: user.email,
      telephone: user.telephone,
      token: generateToken(user),
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur serveur lors de l'inscription",
    });
  }
};


// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
      return res.status(400).json({
        message: "Veuillez saisir votre email et votre mot de passe",
      });
    }

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    const isMatch = await bcrypt.compare(
      motDePasse,
      user.motDePasse
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    return res.status(200).json({
      id: user.id,
      nomEntreprise: user.nomEntreprise,
      nomResponsable: user.nomResponsable,
      email: user.email,
      telephone: user.telephone,
      token: generateToken(user),
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur serveur lors de la connexion",
    });
  }
};


// GET /api/auth/profile
const getProfile = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur serveur lors de la récupération du profil",
    });
  }
};

module.exports = {
  register,
  login,
  getProfile,
};