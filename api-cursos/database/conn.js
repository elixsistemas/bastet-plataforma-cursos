const { Sequelize } = require('sequelize');
require('dotenv').config();

const dialect = process.env.DB_DIALECT || 'mariadb';

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect,
      logging: false,
      define: { freezeTableName: true }
    })
  : new Sequelize(
      process.env.DB_NAME || 'plataforma_cursos',
      process.env.DB_USER || 'root',
      process.env.DB_PASSWORD || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 3306),
        dialect,
        logging: false,
        define: { freezeTableName: true }
      }
    );

module.exports = sequelize;
