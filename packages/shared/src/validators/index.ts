import { z } from 'zod';

// ─── Validadores de Autenticación ────────────
export const loginSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  phone: z.string().optional(),
  role: z.enum(['BUSINESS_OWNER', 'PROFESSIONAL', 'CLIENT']).default('CLIENT'),
});

// ─── Validadores de Inquilino ────────────────
export const createTenantSchema = z.object({
  name: z.string().min(2, 'El nombre del negocio es obligatorio'),
  slug: z.string().min(3, 'El slug debe tener al menos 3 caracteres')
    .regex(/^[a-z0-9-]+$/, 'El slug solo puede contener letras minúsculas, números y guiones'),
  type: z.enum(['BUSINESS', 'INDIVIDUAL']),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  description: z.string().optional(),
});

// ─── Validadores de Reserva ──────────────────
export const createBookingSchema = z.object({
  tenantId: z.string().cuid(),
  professionalId: z.string().cuid(),
  serviceId: z.string().cuid(),
  locationId: z.string().cuid().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato AAAA-MM-DD'),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, 'La hora debe tener formato HH:MM'),
  isHomeVisit: z.boolean().default(false),
  clientLatitude: z.number().optional(),
  clientLongitude: z.number().optional(),
  clientAddress: z.string().optional(),
  notes: z.string().max(500).optional(),
});

// ─── Validadores de Servicio ────────────────
export const createServiceSchema = z.object({
  name: z.string().min(2, 'El nombre del servicio es obligatorio'),
  description: z.string().optional(),
  category: z.enum([
    'HAIRCUT', 'HAIRSTYLING', 'COLORING', 'BEARD', 'SHAVING',
    'MASSAGE', 'FACIAL', 'NAILS', 'EYEBROWS', 'EYELASHES',
    'WAXING', 'MAKEUP', 'SPA', 'OTHER',
  ]),
  duration: z.number().min(15, 'Mínimo 15 minutos').max(480, 'Máximo 8 horas'),
  price: z.number().min(0, 'El precio no puede ser negativo'),
});

// ─── Validadores de Reseña ──────────────────
export const createReviewSchema = z.object({
  bookingId: z.string().cuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

// ─── Validadores de Horario ─────────────────
export const scheduleSchema = z.object({
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  breakStart: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  breakEnd: z.string().regex(/^\d{2}:\d{2}$/).optional(),
});

// Exportar tipos de los validadores
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateTenantInput = z.infer<typeof createTenantSchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type ScheduleInput = z.infer<typeof scheduleSchema>;
