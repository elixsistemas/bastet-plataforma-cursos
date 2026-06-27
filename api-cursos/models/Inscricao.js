const { DataTypes } = require('sequelize');
const db = require('../database/conn');

const Inscricao = db.define('Inscricao', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  canceladoEm: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  indexes: [
    {
      unique: true,
      fields: ['usuarioId', 'cursoId']
    }
  ]
});

module.exports = Inscricao;
