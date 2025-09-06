
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8080;

// CORS: permití al front acceder (ajustá si cambia el puerto del front)
const allowed = process.env.APP_CORS_ALLOWEDORIGINS || 'http://localhost:5173';
app.use(cors({ origin: allowed, credentials: true }));
app.use(express.json());

// Healthcheck (para ver si la API está viva)
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'accesapp-api', time: new Date().toISOString() });
});

// Datos de ejemplo (luego lo reemplazás por Postgres)
const places = [
  { id: 1, name: 'Banco Central', lat: -31.416, lng: -64.183, score: 85 },
  { id: 2, name: 'Farmacia Centro', lat: -31.418, lng: -64.185, score: 62 },
  { id: 3, name: 'Bar Esquina',   lat: -31.417, lng: -64.181, score: 25 }
];

app.get('/api/places', (req, res) => {
  const minScore = parseInt(req.query.minScore || '0', 10);
  res.json(places.filter(p => p.score >= minScore));
});

app.listen(PORT, () => {
  console.log(`[accesapp-api] listening on http://localhost:${PORT}`);
});