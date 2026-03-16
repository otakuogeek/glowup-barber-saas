// ─── Constantes de la Aplicación ─────────────

export const APP_NAME = 'GlowUp';
export const APP_DESCRIPTION = 'Plataforma de Reservas para Belleza y Bienestar';

// ─── Constantes de Reservas ─────────────────
export const BOOKING_SLOT_INTERVAL = 30; // minutos
export const MAX_ADVANCE_BOOKING_DAYS = 60;
export const MIN_CANCELLATION_HOURS = 2;
export const REMINDER_HOURS_BEFORE = [24, 2]; // Enviar recordatorios 24h y 2h antes

// ─── Paginación ─────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ─── Categorías de Servicios con Etiquetas ──
export const SERVICE_CATEGORIES = {
  HAIRCUT: { label: 'Corte de Cabello', icon: '✂️', color: '#6C5CE7' },
  HAIRSTYLING: { label: 'Peinado', icon: '💇', color: '#A29BFE' },
  COLORING: { label: 'Coloración', icon: '🎨', color: '#FD79A8' },
  BEARD: { label: 'Barba', icon: '🧔', color: '#FDCB6E' },
  SHAVING: { label: 'Afeitado', icon: '🪒', color: '#00CEC9' },
  MASSAGE: { label: 'Masaje', icon: '💆', color: '#00B894' },
  FACIAL: { label: 'Facial', icon: '🧖', color: '#E17055' },
  NAILS: { label: 'Uñas', icon: '💅', color: '#FF7675' },
  EYEBROWS: { label: 'Cejas', icon: '🔲', color: '#74B9FF' },
  EYELASHES: { label: 'Pestañas', icon: '👁️', color: '#DFE6E9' },
  WAXING: { label: 'Depilación', icon: '✨', color: '#FFEAA7' },
  MAKEUP: { label: 'Maquillaje', icon: '💄', color: '#E84393' },
  SPA: { label: 'Spa', icon: '🧘', color: '#55EFC4' },
  OTHER: { label: 'Otro', icon: '⭐', color: '#636E72' },
} as const;

// ─── Estados de Reserva con Etiquetas ───────
export const BOOKING_STATUSES = {
  PENDING: { label: 'Pendiente', color: '#FDCB6E', icon: '⏳' },
  CONFIRMED: { label: 'Confirmada', color: '#00B894', icon: '✅' },
  IN_PROGRESS: { label: 'En Progreso', color: '#6C5CE7', icon: '🔄' },
  COMPLETED: { label: 'Completada', color: '#00CEC9', icon: '✨' },
  CANCELLED: { label: 'Cancelada', color: '#FF7675', icon: '❌' },
  NO_SHOW: { label: 'No Asistió', color: '#636E72', icon: '👻' },
} as const;

// ─── Roles de Usuario con Etiquetas ─────────
export const USER_ROLES = {
  SUPER_ADMIN: { label: 'Super Administrador', level: 0 },
  BUSINESS_OWNER: { label: 'Dueño del Negocio', level: 1 },
  PROFESSIONAL: { label: 'Profesional', level: 2 },
  STAFF: { label: 'Personal', level: 3 },
  CLIENT: { label: 'Cliente', level: 4 },
} as const;

// ─── Días de la Semana ──────────────────────
export const DAYS_OF_WEEK = [
  'Domingo', 'Lunes', 'Martes', 'Miércoles',
  'Jueves', 'Viernes', 'Sábado',
] as const;

// ─── Rutas de la API ────────────────────────
export const API_ROUTES = {
  AUTH: '/api/v1/auth',
  TENANTS: '/api/v1/tenants',
  BOOKINGS: '/api/v1/bookings',
  SERVICES: '/api/v1/services',
  PROFESSIONALS: '/api/v1/professionals',
  LOCATIONS: '/api/v1/locations',
  SCHEDULES: '/api/v1/schedules',
  REVIEWS: '/api/v1/reviews',
  NOTIFICATIONS: '/api/v1/notifications',
  SUBSCRIPTIONS: '/api/v1/subscriptions',
  AI: '/api/v1/ai',
  WHATSAPP: '/api/v1/whatsapp',
  LANDING: '/api/v1/landing',
  UPLOAD: '/api/v1/upload',
} as const;
