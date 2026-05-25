const express = require('express');
const cors    = require('cors');
const swaggerUi   = require('swagger-ui-express');
const swaggerSpec = require('./swagger/swaggerConfig');

// Rutas
const authRoutes      = require('./routes/authRoutes');
const ticketRoutes    = require('./routes/ticketRoutes');
const inventarioRoutes = require('./routes/inventarioRoutes');
const usuarioRoutes   = require('./routes/usuarioRoutes');

const app = express();

// ── Middlewares globales ──────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Documentacion Swagger ─────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'API - Mesa de Ayuda TI',
}));

// ── Rutas de la API ───────────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/tickets',    ticketRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/usuarios',   usuarioRoutes);

// ── Ruta raiz ────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Mesa de Ayuda TI - v1.0', docs: '/api-docs' });
});

// ── Manejo de rutas no encontradas ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// ── Manejo global de errores ──────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
