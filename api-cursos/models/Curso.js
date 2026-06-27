const { DataTypes } = require('sequelize');
const db = require('../database/conn');

const Curso = db.define('Curso', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  capa: {
    type: DataTypes.STRING,
    allowNull: false
  },
  inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
});

module.exports = Curso;
