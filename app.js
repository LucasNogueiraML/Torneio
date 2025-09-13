const express = require('express');
const app = express();
const convidadosRouter = require('./convidados.route');

app.use(express.json());
app.use('/convidados', convidadosRouter);

module.exports = app;
