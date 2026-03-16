// ─── Tipos Compartidos para GlowUp ───────────

// ─── Respuesta de API ────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ─── Usuario ─────────────────────────────────
export type UserRole = 'SUPER_ADMIN' | 'BUSINESS_OWNER' | 'PROFESSIONAL' | 'STAFF' | 'CLIENT';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  emailVerified?: Date;
  createdAt: Date;
}

// ─── Inquilino (Negocio) ─────────────────────
export type TenantType = 'BUSINESS' | 'INDIVIDUAL';
export type TenantStatus = 'TRIAL' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  type: TenantType;
  status: TenantStatus;
  description?: string;
  customDomain?: string;
  phone?: string;
  email?: string;
  settings?: Record<string, unknown>;
}

// ─── Local ───────────────────────────────────
export interface Location {
  id: string;
  tenantId: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  isActive: boolean;
}

// ─── Profesional ─────────────────────────────
export interface Professional {
  id: string;
  userId: string;
  tenantId: string;
  displayName: string;
  bio?: string;
  specialties?: string[];
  isIndependent: boolean;
  offersHomeVisit: boolean;
  homeVisitRadius?: number;
  homeVisitExtraCharge?: number;
  isActive: boolean;
}

// ─── Servicio ────────────────────────────────
export type ServiceCategory =
  | 'HAIRCUT' | 'HAIRSTYLING' | 'COLORING' | 'BEARD' | 'SHAVING'
  | 'MASSAGE' | 'FACIAL' | 'NAILS' | 'EYEBROWS' | 'EYELASHES'
  | 'WAXING' | 'MAKEUP' | 'SPA' | 'OTHER';

export interface Service {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  category: ServiceCategory;
  duration: number; // en minutos
  price: number;
  image?: string;
  isActive: boolean;
}

// ─── Reserva ─────────────────────────────────
export type BookingStatus =
  | 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS'
  | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface Booking {
  id: string;
  tenantId: string;
  clientId: string;
  professionalId: string;
  serviceId: string;
  locationId?: string;
  date: Date;
  startTime: string;
  endTime: string;
  totalPrice: number;
  isHomeVisit: boolean;
  clientAddress?: string;
  clientLatitude?: number;
  clientLongitude?: number;
  status: BookingStatus;
  notes?: string;
  cancelReason?: string;
  cancelledBy?: string;
  cancelledAt?: Date;
}

// ─── Reseña ──────────────────────────────────
export interface Review {
  id: string;
  bookingId: string;
  clientId: string;
  professionalId: string;
  tenantId: string;
  rating: number; // 1-5
  comment?: string;
  response?: string; // respuesta del profesional
  createdAt: Date;
}

// ─── Suscripción ─────────────────────────────
export type PlanType = 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';

export interface Subscription {
  id: string;
  tenantId: string;
  planType: PlanType;
  status: 'ACTIVE' | 'PAST_DUE' | 'CANCELLED';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}

// ─── Notificación ────────────────────────────
export type NotificationChannel = 'EMAIL' | 'SMS' | 'WHATSAPP' | 'PUSH';
export type NotificationType = 'BOOKING_CONFIRMATION' | 'BOOKING_REMINDER' | 'BOOKING_CANCELLED' | 'REVIEW_REQUEST' | 'GENERAL';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  channel: NotificationChannel;
  title: string;
  message: string;
  isRead: boolean;
  sentAt: Date;
}

// ─── Horario ─────────────────────────────────
export interface Schedule {
  id: string;
  professionalId: string;
  dayOfWeek: number; // 0=Domingo, 1=Lunes, ..., 6=Sábado
  startTime: string;
  endTime: string;
  breakStart?: string;
  breakEnd?: string;
  isActive: boolean;
}

// ─── Slot de Disponibilidad ──────────────────
export interface TimeSlot {
  time: string;
  endTime: string;
  isAvailable: boolean;
}
