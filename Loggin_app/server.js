require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();

app.use(express.json());
app.use(cookieParser());

// Servir la carpeta /public como raíz del sitio
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de autenticación (si ya las tienes creadas)
app.use('/api/auth', require('./routes/authRoutes'));

// (Opcional) Ruta de salud para verificar que es tu server
app.get('/ping', (req,res)=>res.json({ok:true, server:'express'}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
