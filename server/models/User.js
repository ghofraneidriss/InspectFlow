const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  nomEntreprise: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  nomResponsable: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },

  telephone: {
    type: DataTypes.STRING,
  },

  motDePasse: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = User;