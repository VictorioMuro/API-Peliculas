const express = require('express');
const app = express();

const logger = require('./middlewares/logger');
const apiKey = require('./middlewares/apiKey');
const peliculasRoutes = require('./routes/peliculas.routes');
const authRoutes = require('./routes/auth.routes');
const validarToken = require('./middlewares/auth');



app.use(express.json());
app.use(logger);
app.use(apiKey);
app.use('/auth', authRoutes);

app.use('/peliculas', validarToken, peliculasRoutes);
app.use('/peliculas', peliculasRoutes);

module.exports = app;