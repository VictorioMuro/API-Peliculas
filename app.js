const express = require('express');
const app = express();

const logger = require('./middlewares/logger');
const apiKey = require('./middlewares/apiKey');
const peliculasRoutes = require('./routes/peliculas.routes');

app.use(express.json());
app.use(logger);
app.use(apiKey);

app.use('/peliculas', peliculasRoutes);

module.exports = app;