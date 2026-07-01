const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Report = sequelize.define("Report", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  nomFichier: {
    type: DataTypes.STRING,
  },

  urlPdf: {
    type: DataTypes.STRING,
  },

  dateGeneration: {
    type: DataTypes.DATE,
  },

});

module.exports = Report;