const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});

const Article = sequelize.define('Article', {
  titre: { type: DataTypes.STRING, allowNull: false }, // Validation: titre non vide [cite: 101]
  contenu: { type: DataTypes.TEXT, allowNull: false },
  auteur: { type: DataTypes.STRING, allowNull: false }, // Validation: auteur obligatoire [cite: 101]
  date: { type: DataTypes.DATEONLY, defaultValue: Sequelize.NOW },
  categorie: { type: DataTypes.STRING },
  tags: { type: DataTypes.STRING }
});

module.exports = { Article, sequelize };