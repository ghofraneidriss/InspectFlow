const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const InspectionType = require("../enums/InspectionType");
const Statut = require("../enums/Statut");

const QuoteRequest = sequelize.define("QuoteRequest", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  reference: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  typeInspection: {
    type: DataTypes.ENUM(...Object.values(InspectionType)),
    allowNull: false,
  },

  adresse: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  dateSouhaitee: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
  },

  prixEstime: {
    type: DataTypes.FLOAT,
  },

  statut: {
    type: DataTypes.ENUM(...Object.values(Statut)),
    defaultValue: Statut.EN_ATTENTE,
  },

});

module.exports = QuoteRequest;