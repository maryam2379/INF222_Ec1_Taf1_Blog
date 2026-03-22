const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models/article');
const articleRoutes = require('./routes/articleroutes');

const app = express();
app.use(bodyParser.json());

app.use('/api', articleRoutes);

const PORT = 3000;
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
});