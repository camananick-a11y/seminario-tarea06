// Configuración principal de Express: middlewares, CORS y rutas
const express         = require('express');
const cors            = require('cors');
const distritosRoutes = require('./src/routes/distritosRoutes');

const app = express();

// Middlewares
app.use(cors({
  origin:  ['http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/distritos', distritosRoutes);

// Ruta de salud
app.get('/', (req, res) => {
  res.json({ message: 'API Distritos activa', version: '1.0.0' });
});

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Manejador global de errores
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
