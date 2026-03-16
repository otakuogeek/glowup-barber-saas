# 💈 GlowUp SaaS - Plataforma de Reservas para Belleza y Bienestar

## Descripción General del Proyecto
**GlowUp** es una plataforma SaaS multi-inquilino para negocios de belleza, bienestar y cuidado personal. Permite a barberías, salones, estilistas, masajistas, técnicos de uñas y otros profesionales de estética gestionar reservas, clientes y promociones a través de un sistema moderno impulsado por inteligencia artificial.

---

## 🏗️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Frontend** | Next.js 14 (App Router), TypeScript, Sistema CSS Unificado |
| **Backend** | Node.js, Express.js, TypeScript |
| **Base de Datos** | MySQL 8 (mediante Prisma ORM) |
| **Autenticación** | NextAuth.js (Google, Facebook, Credenciales) |
| **Mapas** | Leaflet.js |
| **Agente IA** | API de OpenAI (GPT-4) |
| **Mensajería** | API de WhatsApp Business de Meta (WABA) |
| **Almacenamiento** | Cloudinary / AWS S3 |
| **Tiempo Real** | Socket.io |
| **Despliegue** | Docker, Nginx (proxy reverso para subdominios) |

---

## 📁 Estructura del Monorepo

```
barber-/
├── AGENT.md
├── package.json                    # Configuración raíz del workspace
├── docker-compose.yml
├── .env.example
│
├── packages/
│   ├── database/                   # Esquema Prisma + migraciones
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── migrations/
│   │   ├── src/
│   │   │   └── client.ts
│   │   └── package.json
│   │
│   ├── shared/                     # Tipos, utilidades y constantes compartidas
│   │   ├── src/
│   │   │   ├── types/
│   │   │   ├── constants/
│   │   │   ├── validators/
│   │   │   └── utils/
│   │   └── package.json
│   │
│   └── ui/                         # Componentes UI compartidos + Sistema CSS
│       ├── src/
│       │   ├── styles/
│       │   │   ├── globals.css       # Sistema de diseño CSS unificado
│       │   │   ├── variables.css     # Propiedades personalizadas CSS
│       │   │   ├── components.css    # Estilos de componentes
│       │   │   ├── layouts.css       # Utilidades de diseño
│       │   │   └── animations.css    # Micro-animaciones
│       │   └── components/
│       └── package.json
│
├── apps/
│   ├── api/                        # API REST del Backend
│   │   ├── src/
│   │   │   ├── app.ts
│   │   │   ├── server.ts
│   │   │   ├── config/
│   │   │   │   ├── database.ts
│   │   │   │   ├── auth.ts
│   │   │   │   └── env.ts
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── auth.controller.ts
│   │   │   │   │   ├── auth.service.ts
│   │   │   │   │   ├── auth.routes.ts
│   │   │   │   │   └── auth.middleware.ts
│   │   │   │   ├── tenant/
│   │   │   │   │   ├── tenant.controller.ts
│   │   │   │   │   ├── tenant.service.ts
│   │   │   │   │   └── tenant.routes.ts
│   │   │   │   ├── booking/
│   │   │   │   │   ├── booking.controller.ts
│   │   │   │   │   ├── booking.service.ts
│   │   │   │   │   └── booking.routes.ts
│   │   │   │   ├── professional/
│   │   │   │   ├── service-catalog/
│   │   │   │   ├── location/
│   │   │   │   ├── schedule/
│   │   │   │   ├── client/
│   │   │   │   ├── review/
│   │   │   │   ├── notification/
│   │   │   │   ├── subscription/
│   │   │   │   ├── ai-agent/
│   │   │   │   ├── whatsapp/
│   │   │   │   └── landing/
│   │   │   ├── middleware/
│   │   │   │   ├── tenantResolver.ts
│   │   │   │   ├── rateLimiter.ts
│   │   │   │   └── errorHandler.ts
│   │   │   └── utils/
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── web/                        # Frontend Next.js
│       ├── src/
│       │   ├── app/
│       │   │   ├── (public)/          # Páginas públicas
│       │   │   │   ├── page.tsx           # Página de inicio
│       │   │   │   ├── login/
│       │   │   │   ├── register/
│       │   │   │   └── [slug]/            # Landing pages de inquilinos
│       │   │   ├── (dashboard)/       # Paneles protegidos
│       │   │   │   ├── admin/             # Super Administrador
│       │   │   │   ├── business/          # Dueño del Negocio
│       │   │   │   ├── professional/      # Profesional Independiente
│       │   │   │   ├── staff/             # Profesional Dependiente
│       │   │   │   └── client/            # Portal del Cliente
│       │   │   ├── booking/           # Flujo de reservas
│       │   │   │   ├── [tenantSlug]/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   ├── services/
│       │   │   │   │   ├── calendar/
│       │   │   │   │   └── confirm/
│       │   │   └── api/
│       │   ├── components/
│       │   ├── hooks/
│       │   ├── lib/
│       │   └── stores/
│       ├── public/
│       ├── package.json
│       └── next.config.js
│
└── .agents/
    └── workflows/
        ├── setup.md
        ├── new-module.md
        ├── database-migration.md
        └── deployment.md
```

---

## 👥 Roles de Usuario y Paneles de Control

### 1. Super Administrador (`/admin`)
- Gestionar todas las suscripciones e inquilinos
- Ver analíticas y métricas de la plataforma
- Administrar planes y precios
- Aprobar/suspender inquilinos
- Configuración del sistema

### 2. Dueño del Negocio (`/business`)
- Gestionar perfil del negocio, locales y horarios
- Registrar y administrar personal/profesionales
- Ver todas las reservas de todos los locales
- Gestionar catálogo de servicios y precios
- Ver reseñas y calificaciones (globales)
- Configurar integración con WhatsApp Business
- Promociones y editor de landing page
- Reportes financieros

### 3. Profesional Independiente (`/professional`)
- Gestionar perfil personal y portafolio
- Establecer horario y disponibilidad propios
- Gestionar reservas directamente
- Ver/responder reseñas
- Habilitar servicio a domicilio
- Landing page personal
- Interacción directa con clientes

### 4. Profesional Dependiente (`/staff`)
- Ver solo las reservas asignadas
- Gestionar horario personal
- Actualizar estado de reservas
- Ver sus propias reseñas
- No puede ver información financiera del negocio

### 5. Cliente (`/client`)
- Buscar negocios y profesionales
- Agendar citas (en local o a domicilio)
- Ver estado e historial de reservas
- Enviar ubicación por mapa para citas a domicilio
- Calificar y reseñar después del servicio
- Recibir recordatorios y notificaciones
- Cancelar/reprogramar citas

---

## 🔄 Flujos Principales

### Flujo de Reserva
```
1. El cliente selecciona Negocio/Profesional
2. Elige el tipo de servicio y ve el precio
3. Selecciona fecha en el calendario
4. Escoge horario disponible
5. Confirma la reserva → Se muestra el costo
6. Recibe confirmación + recordatorio
7. Post-servicio → Calificar y reseñar
```

### Flujo del Agente IA
```
1. El cliente envía mensaje por WhatsApp
2. El Agente IA procesa la intención (reservar/cancelar/reprogramar)
3. Verifica disponibilidad por local/profesional
4. Propone horarios disponibles
5. Confirma la reserva en nombre del cliente
6. Envía mensaje de confirmación
```

### Flujo de Servicio a Domicilio
```
1. El profesional habilita la opción "a domicilio"
2. El cliente selecciona servicio a domicilio al reservar
3. El cliente comparte ubicación por mapa Leaflet
4. El profesional ve la ruta y confirma
5. El sistema calcula el precio ajustado
```

---

## 🗄️ Esquema de Base de Datos (Entidades Principales)

| Entidad | Descripción |
|---------|------------|
| `Tenant` | Cuenta de negocio/profesional (raíz multi-inquilino) |
| `User` | Todos los usuarios (admin, dueño, profesional, cliente) |
| `Location` | Locales físicos del negocio |
| `Professional` | Perfiles profesionales vinculados al inquilino |
| `Service` | Catálogo de servicios (corte, masaje, uñas, etc.) |
| `Schedule` | Horarios de trabajo por profesional/local |
| `Booking` | Citas con seguimiento de estado |
| `Review` | Calificaciones y comentarios |
| `Subscription` | Plan e información de facturación |
| `Notification` | Recordatorios, alertas y mensajes |
| `LandingPage` | Configuración de landing page por inquilino/profesional |
| `WABAConfig` | Configuración de API WhatsApp Business por inquilino |
| `AIConversation` | Historial de conversaciones del agente IA |

---

## 🎨 Sistema de Diseño (CSS Unificado)

### Paleta de Colores
```css
--color-primary: #6C5CE7;        /* Púrpura Real */
--color-secondary: #00CEC9;      /* Acento Turquesa */
--color-accent: #FD79A8;         /* Rosa */
--color-success: #00B894;        /* Esmeralda */
--color-warning: #FDCB6E;        /* Dorado */
--color-danger: #FF7675;         /* Rojo Coral */
--color-dark: #0D1117;           /* Oscuro Profundo */
--color-surface: #161B22;        /* Superficie de Tarjeta */
--color-border: #21262D;         /* Borde Sutil */
--color-text: #F0F6FC;           /* Texto Principal */
--color-text-muted: #8B949E;     /* Texto Secundario */
```

### Principios de Diseño
- **Modo oscuro primero** con opción de modo claro
- **Glassmorfismo** para tarjetas y modales
- **Micro-animaciones suaves** en todas las interacciones
- **Diseño mobile-first** responsivo
- **Espaciado consistente** usando grilla de 4px/8px
- **Tipografía moderna** usando Inter + Outfit

---

## 📋 Fases de Desarrollo

### Fase 1: Fundación (Actual)
- [x] Estructura del proyecto y AGENT.md
- [ ] Esquema de base de datos (Prisma)
- [ ] Sistema de autenticación (Login social)
- [ ] Sistema de diseño CSS unificado
- [ ] Estructura base de API con rutas modulares

### Fase 2: Funcionalidades Principales
- [ ] Gestión de inquilinos (multi-tenencia)
- [ ] CRUD del catálogo de servicios
- [ ] Perfiles profesionales
- [ ] Gestión de horarios/disponibilidad
- [ ] Sistema de reservas con calendario

### Fase 3: Paneles de Control
- [ ] Panel de Super Administrador
- [ ] Panel del Dueño del Negocio
- [ ] Paneles de Profesionales (independiente + dependiente)
- [ ] Portal del Cliente

### Fase 4: Funcionalidades Avanzadas
- [ ] Integración del Agente IA
- [ ] API de WhatsApp Business (WABA)
- [ ] Generador de landing pages
- [ ] Servicio a domicilio con mapas Leaflet
- [ ] Sistema de reseñas y calificaciones
- [ ] Sistema de notificaciones/recordatorios

### Fase 5: Pulido y Lanzamiento
- [ ] Sistema de suscripciones/facturación
- [ ] Enrutamiento de dominios/subdominios personalizados
- [ ] Optimización de rendimiento
- [ ] Auditoría de seguridad
- [ ] Documentación

---

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Configurar base de datos
npx prisma generate --schema=packages/database/prisma/schema.prisma
npx prisma migrate dev --schema=packages/database/prisma/schema.prisma

# Iniciar desarrollo
npm run dev          # Inicia API y Web simultáneamente

# Servicios individuales
npm run dev:api      # Solo Backend (puerto 4000)
npm run dev:web      # Solo Frontend (puerto 3000)
```

---

## 📝 Patrón de Módulos API

Cada módulo sigue esta estructura:
```
nombre-modulo/
├── modulo.controller.ts    # Controladores HTTP
├── modulo.service.ts       # Lógica de negocio
├── modulo.routes.ts        # Rutas de Express
├── modulo.validator.ts     # Validación de entrada (Zod)
├── modulo.types.ts         # Interfaces TypeScript
└── modulo.test.ts          # Pruebas unitarias
```

---

## 🔐 Estrategia Multi-Inquilino

- **Base de datos compartida, datos separados por inquilino** mediante clave foránea `tenantId`
- **Enrutamiento por subdominio**: `{nombre-negocio}.glowup.com`
- **Soporte de dominio personalizado** mediante configuración de proxy reverso Nginx
- **Middleware de resolución de inquilino** extrae el inquilino del hostname
- **Aislamiento de datos** forzado a nivel de consulta mediante middleware de Prisma
