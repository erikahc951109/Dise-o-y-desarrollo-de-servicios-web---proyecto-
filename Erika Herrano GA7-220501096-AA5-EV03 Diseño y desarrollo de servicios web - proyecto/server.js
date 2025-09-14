// server.js - Punto de entrada para el servicio de Pluma Libre
const express = require('express');
const bodyParser = require('body-parser');
const acrosticoRoutes = require('./routes/acrosticos');
const app = express();

app.use(bodyParser.json());
app.use('/api/acrosticos', acrosticoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Pluma Libre - Servicios corriendo en http://localhost:${PORT}/api/acrosticos`);
});
