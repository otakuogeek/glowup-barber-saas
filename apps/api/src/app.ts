import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import { tenantResolver } from './middleware/tenantResolver';

// Importar rutas de módulos
import authRoutes from './modules/auth/auth.routes';
import tenantRoutes from './modules/tenant/tenant.routes';
import bookingRoutes from './modules/booking/booking.routes';
import professionalRoutes from './modules/professional/professional.routes';
import serviceRoutes from './modules/service-catalog/service.routes';
import locationRoutes from './modules/location/location.routes';
import scheduleRoutes from './modules/schedule/schedule.routes';
import reviewRoutes from './modules/review/review.routes';

const app = express();

// ─── Middleware Global ───────────────────────
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);

// ─── Resolución de Inquilino ─────────────────
app.use(tenantResolver);

// ─── Verificación de Estado ──────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    servicio: 'API GlowUp',
    version: '1.0.0',
  });
});

// ─── Rutas de la API ─────────────────────────
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tenants', tenantRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/professionals', professionalRoutes);
app.use('/api/v1/services', serviceRoutes);
app.use('/api/v1/locations', locationRoutes);
app.use('/api/v1/schedules', scheduleRoutes);
app.use('/api/v1/reviews', reviewRoutes);

// ─── Manejo de Errores ──────────────────────
app.use(errorHandler);

export default app;
