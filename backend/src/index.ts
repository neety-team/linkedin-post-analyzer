import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

// Catch process-level crashes
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err.message, err.stack);
});
process.on('unhandledRejection', (err: any) => {
  console.error('UNHANDLED REJECTION:', err?.message, err?.stack);
});

import { runMigrations } from './db/migrate';
import { reclassifyIfRulesChanged } from './services/pillarBackfill';
import { recalcTopSiCambiaronLasReglas } from './services/topCreadorBackfill';
import creatorsRouter from './routes/creators';
import postsRouter from './routes/posts';
import analysisRouter from './routes/analysis';
import chatRouter from './routes/chat';
import networkRouter from './routes/network';
import discoverRouter from './routes/discover';
import ideasRouter from './routes/ideas';
import accountsRouter from './routes/accounts';
import usageRouter from './routes/usage';
import reactionsRouter from './routes/reactions';
import { startPostMonitor } from './services/postMonitor';
import { startAnuncioChat } from './services/anuncioChat';
import { startAvisoWebinarLuma } from './services/avisoWebinarLuma';
import { startPublicador } from './services/publicadorLinkedin';
import { startAbeja } from './services/abeja';
import { startTraerTrasPublicar } from './services/traerTrasPublicar';
import { startNewsletterMetricas } from './services/metricasNewsletter';
import { startFotoListasBrevo } from './services/listasBrevo';
import { basicAuthMiddleware, identidadDe } from './middleware/basicAuth';
import rastroRouter from './routes/rastro';
import gateProxyRouter from './routes/gateProxy';
import outliersRouter from './routes/outliers';
import pillarsRouter from './routes/pillars';
import semanaRouter from './routes/semana';
import newsletterRouter from './routes/newsletter';
import metricasRouter from './routes/metricas';
import usadoRouter from './routes/usado';
import mcpRouter from './mcp/http';

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

app.use(cors({ origin: '*' }));
// Body limit lifted from the default (~100kb) so endpoints that accept
// base64-encoded media (e.g. uploaded references for analysis) don't get
// rejected. 16mb keeps us well under typical proxy limits.
app.use(express.json({ limit: '16mb' }));
// El gate de /r/ es un <form> HTML normal, no JSON: sin esto, req.body llega
// vacío y el correo se pierde sin decir nada.
app.use(express.urlencoded({ extended: false }));

// Log every request (before auth so probe attempts are visible in logs)
app.use((req, _res, next) => {
  console.log(`[REQ] ${req.method} ${req.path}`);
  next();
});

// HTTP Basic Auth gate. Mounted BEFORE routes and static files so both the
// API and the frontend index.html require credentials. Activated only when
// APP_BASIC_USER and APP_BASIC_PASS are set in env (Railway). Skips OPTIONS
// preflights and /health endpoints so CORS and uptime checks keep working.
app.use(basicAuthMiddleware());

// Routes
// /r/… va ANTES que nada y fuera del auth: son las páginas públicas del lead
// magnet, las únicas de toda la app que abre gente de fuera.
app.use('/r', rastroRouter);
// Público (ver basicAuth). La ruta es EXACTAMENTE /api/submit porque el fetch de
// neety-form.js es relativo a eso y su fichero no se toca.
app.use('/api/submit', gateProxyRouter);
app.use('/api/creators', creatorsRouter);
app.use('/api/creators', postsRouter);
app.use('/api/posts', postsRouter);
app.use('/api/creators', analysisRouter);
app.use('/api/analysis', analysisRouter);
app.use('/api/chat', chatRouter);
app.use('/api/network', networkRouter);
app.use('/api/discover', discoverRouter);
app.use('/api/ideas', ideasRouter);
app.use('/api/accounts', accountsRouter);
app.use('/api/usage', usageRouter);
app.use('/api/reactions', reactionsRouter);
app.use('/api/outliers', outliersRouter);
app.use('/api/pillars', pillarsRouter);
app.use('/api/semana', semanaRouter);
app.use('/api/newsletter', newsletterRouter);
// Métricas contra objetivos y el embudo del contenido (2026-12-01). Con API_TOKEN la leen las rutinas.
app.use('/api/metricas', metricasRouter);
// Lo ya usado en correos y posts, para los validadores (2026-11-24). Con el token de máquinas.
app.use('/api/usado', usadoRouter);
// El MCP por HTTP. Va DESPUES del basicAuthMiddleware (montado arriba), asi que
// hereda el mismo Basic Auth que el resto de la app: el cliente MCP manda la
// cabecera Authorization y no hay una segunda credencial que mantener.
app.use('/mcp', mcpRouter);

// Quien esta mirando: la persona, si entro por el login central de neety.team
// (ver middleware/basicAuth.ts). Con la contraseña compartida no se sabe y va null.
app.get('/api/yo', (req, res) => {
  const yo = identidadDe(req);
  res.json({ identidad: yo ? { email: yo.email, nombre: yo.nombre } : null });
});

// Health check
app.get('/api/health', (_req, res) => {
  // commit: el que esta desplegado, para esperar a un despliegue sin adivinar.
  res.json({ status: 'ok', timestamp: new Date().toISOString(), commit: (process.env.RAILWAY_GIT_COMMIT_SHA || '').slice(0, 7) || null });
});

// Catch-all for unknown API routes
app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

// Express error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error('[EXPRESS ERROR]', err.message, err.stack);
  res.status(500).json({ error: err.message });
});

// Serve frontend static files in production
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));
app.get('*', (_req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

runMigrations()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
    startPostMonitor();
    // Anuncia solo en el Google Chat del equipo el post de cada mañana.
    // Apagado salvo que AUTO_CHAT_ANNOUNCE=1: escribe al chat de toda la
    // empresa y eso no se enciende con un despliegue.
    startAnuncioChat();
    // Avisa al chat de Growth & Sales de cada inscrito al webinar de Luma.
    // Apagado salvo que exista LUMA_CHAT_WEBHOOK_URL.
    startAvisoWebinarLuma();
    // Sube a LinkedIn los posts de /semana que se han programado, a su hora.
    // Solo publica de verdad con la subida automática encendida desde la página Semana.
    startPublicador();
    startAbeja();
    // Pulsa solo «Traer posts nuevos» unos minutos después de cada post de Semana.
    startTraerTrasPublicar();
    // Lee las campanas de Brevo (cada 6 h) y barre los clics por contacto (cada dia, 07:00 Madrid).
    startNewsletterMetricas();
    // Guarda una vez al dia el total de las listas 15, 27 y 28 de Brevo (altas y bajas por fecha).
    startFotoListasBrevo();
    // Reprocesa el pilar del historico SOLO si han cambiado las reglas de
    // services/pillar.ts (guarda de version en app_state). No bloquea el
    // arranque y no corre a diario: el disparador es el cambio de reglas.
    void reclassifyIfRulesChanged();
    // Marca `top_del_creador` en todo el historico SOLO si han cambiado sus
    // reglas (misma guarda de version). Sin esto el Explorer se queda vacio
    // hasta que cada cuenta pase por el scraper.
    void recalcTopSiCambiaronLasReglas();
  })
  .catch((err) => {
    console.error('Failed to run migrations:', err);
    process.exit(1);
  });

export default app;
