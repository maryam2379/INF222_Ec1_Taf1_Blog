const { Article } = require('../models/article');
const { Op } = require('sequelize');

// Créer un article (POST) [cite: 46]
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json({ message: "Article créé avec succès", id: article.id, article }); // Code 201 [cite: 102]
  } catch (error) {
    res.status(400).json({ error: "Requête mal formée" }); // Code 400 [cite: 102]
  }
};

// Lire tous les articles (GET) [cite: 53]
exports.getAllArticles = async (req, res) => {
  const articles = await Article.findAll();
  res.status(200).json(articles); // Code 200 [cite: 102]
};

// Rechercher un article (GET /search) [cite: 89]
exports.searchArticles = async (req, res) => {
  const { query } = req.query;
  const articles = await Article.findAll({
    where: {
      [Op.or]: [
        { titre: { [Op.like]: `%${query}%` } },
        { contenu: { [Op.like]: `%${query}%` } }
      ]
    }
  });
  res.status(200).json(articles);
};

// Lire un article unique par ID [cite: 57]
exports.getArticleById = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (!article) return res.status(404).json({ error: "Article non trouvé" }); // Code 404 [cite: 102]
  res.status(200).json(article);
};

// Modifier un article (PUT) [cite: 60]
exports.updateArticle = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (!article) return res.status(404).json({ error: "Article non trouvé" });
  await article.update(req.body);
  res.status(200).json({ message: "Mise à jour réussie" });
};

// Supprimer un article (DELETE) [cite: 85]
exports.deleteArticle = async (req, res) => {
  const article = await Article.findByPk(req.params.id);
  if (!article) return res.status(404).json({ error: "Article non trouvé" });
  await article.destroy();
  res.status(200).json({ message: "Suppression réussie" });
};