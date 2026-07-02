const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const sequelize = require("./config/database");
const path = require("path");
const reportRoutes = require("./routes/reportRoutes");
const authRoutes   = require("./routes/authRoutes");
const quoteRoutes  = require("./routes/quoteRoutes");

// Charger les relations entre les modèles
require("./models");

const app = express();

app.use(cors());
app.use(express.json());

// Auth routes
app.use("/api/auth", authRoutes);

// Quotes routes
app.use("/api/quotes", quoteRoutes);

// PDF routes
app.use("/api/reports", reportRoutes);

// Make PDFs public
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);
sequelize
  .authenticate()
  .then(() => {
    console.log("MySQL connecté");
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log("Tables créées");
  })
  .catch((err) => {
    console.error(err);
  });

app.get("/", (req, res) => {
  res.send("InspectFlow API fonctionne !");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});