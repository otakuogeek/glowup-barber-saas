import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando carga de datos de prueba...');

  // Limpiar base de datos (Opcional, ten cuidado en producción)
  await prisma.booking.deleteMany();
  await prisma.schedule.deleteMany();
  await prisma.professionalService.deleteMany();
  await prisma.service.deleteMany();
  await prisma.location.deleteMany();
  await prisma.professional.deleteMany();
  await prisma.user.deleteMany();
  await prisma.tenant.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 12);

  // ─── 0. Super Admin ──────────────────────────────────────────
  console.log('👤 Creando Super Admin...');
  await prisma.user.create({
    data: {
      name: 'GlowUp Admin',
      email: 'admin@glowup.com',
      password: passwordHash,
      role: 'SUPER_ADMIN',
      phone: '+10000000000',
    },
  });

  // ─── 1. Dueño de Negocio y su Salón ──────────────────────────
  console.log('🏢 Creando Negocio (Cadena de Peluquería)...');
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Mi Salón Increíble',
      slug: 'mi-salon',
      type: 'BUSINESS',
      status: 'ACTIVE',
      description: 'El mejor salón de la ciudad.',
      locations: {
        create: [
          {
            name: 'Local Centro',
            address: 'Av. Principal 123',
            city: 'Caracas',
            state: 'Miranda',
            isActive: true,
          },
          {
            name: 'Local Norte',
            address: 'CC Las Américas, Nivel 2',
            city: 'Caracas',
            state: 'Miranda',
            isActive: true,
          }
        ]
      }
    },
    include: { locations: true }
  });

  console.log('👤 Creando Dueño de Negocio...');
  const businessOwner = await prisma.user.create({
    data: {
      name: 'Carlos Salón',
      email: 'carlos@misalon.com',
      password: passwordHash,
      role: 'BUSINESS_OWNER',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
      professional: {
        create: {
          tenantId: tenant.id,
          displayName: 'Carlos M.',
          isIndependent: false,
          offersHomeVisit: false,
          locationId: tenant.locations[0].id
        }
      }
    },
    include: { professional: true }
  });

  // ─── 2. Servicios del Negocio ──────────────────────────────
  console.log('✂️ Creando Servicios...');
  const srvCorte = await prisma.service.create({
    data: { tenantId: tenant.id, name: 'Corte de Cabello Clásico', category: 'HAIRCUT', duration: 30, price: 15 }
  });
  const srvBarba = await prisma.service.create({
    data: { tenantId: tenant.id, name: 'Arreglo de Barba', category: 'BEARD', duration: 20, price: 10 }
  });
  const srvColor = await prisma.service.create({
    data: { tenantId: tenant.id, name: 'Coloración Completa', category: 'COLORING', duration: 120, price: 60 }
  });

  // ─── 3. Personal (Staff) ───────────────────────────────────
  console.log('💇 Creando Profesionales de Staff...');
  const staff1 = await prisma.user.create({
    data: {
      name: 'Miguel Torres',
      email: 'miguel@misalon.com',
      password: passwordHash,
      role: 'STAFF',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Miguel',
      professional: {
        create: {
          tenantId: tenant.id,
          displayName: 'Miguel T.',
          isIndependent: false,
          offersHomeVisit: false,
          specialties: ['HAIRCUT', 'BEARD'],
          locationId: tenant.locations[0].id,
          professionalServices: {
            create: [{ serviceId: srvCorte.id }, { serviceId: srvBarba.id }]
          }
        }
      }
    },
    include: { professional: true }
  });

  const staff2 = await prisma.user.create({
    data: {
      name: 'Elena Vargas',
      email: 'elena@misalon.com',
      password: passwordHash,
      role: 'STAFF',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
      professional: {
        create: {
          tenantId: tenant.id,
          displayName: 'Elena V.',
          isIndependent: false,
          offersHomeVisit: false,
          specialties: ['COLORING', 'HAIRSTYLING'],
          locationId: tenant.locations[1].id,
          professionalServices: {
            create: [{ serviceId: srvColor.id }, { serviceId: srvCorte.id }]
          }
        }
      }
    },
    include: { professional: true }
  });

  // Crear Horarios para el Staff (Lunes a Viernes, 9am - 5pm)
  const schedules = [];
  for (let day = 1; day <= 5; day++) {
    schedules.push({ professionalId: staff1.professional!.id, locationId: tenant.locations[0].id, dayOfWeek: day, startTime: '09:00', endTime: '17:00' });
    schedules.push({ professionalId: staff2.professional!.id, locationId: tenant.locations[1].id, dayOfWeek: day, startTime: '09:00', endTime: '17:00' });
    schedules.push({ professionalId: businessOwner.professional!.id, locationId: tenant.locations[0].id, dayOfWeek: day, startTime: '09:00', endTime: '17:00' });
  }
  await prisma.schedule.createMany({ data: schedules });

  // ─── 4. Profesional Independiente ──────────────────────────
  console.log('✂️ Creando Profesional Independiente...');
  const independentTenant = await prisma.tenant.create({
    data: {
      name: 'Roberto Masajes',
      slug: 'roberto-relax',
      type: 'INDIVIDUAL',
      status: 'ACTIVE',
      locations: {
        create: [{ name: 'Consultorio Roberto', address: 'Las Mercedes', city: 'Caracas', state: 'Miranda', isActive: true }]
      }
    },
    include: { locations: true }
  });

  await prisma.user.create({
    data: {
      name: 'Roberto Ruiz',
      email: 'roberto@relax.com',
      password: passwordHash,
      role: 'PROFESSIONAL', // Profesional independiente
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
      professional: {
        create: {
          tenantId: independentTenant.id,
          displayName: 'Roberto R.',
          isIndependent: true,
          offersHomeVisit: true, // Ofrece servicio a domicilio
          homeVisitRadius: 15,
          locationId: independentTenant.locations[0].id,
          services: {
            create: [
              { service: { create: { tenantId: independentTenant.id, name: 'Masaje Relajante', category: 'MASSAGE', duration: 60, price: 40 } } }
            ]
          }
        }
      }
    }
  });

  // ─── 5. Cliente de Prueba ──────────────────────────────────
  console.log('👤 Creando Cliente...');
  const client1 = await prisma.user.create({
    data: {
      name: 'Ana García',
      email: 'ana@cliente.com',
      password: passwordHash,
      role: 'CLIENT',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
      phone: '+584120000000'
    }
  });

  const client2 = await prisma.user.create({
    data: {
      name: 'Luis Rodríguez',
      email: 'luis@cliente.com',
      password: passwordHash,
      role: 'CLIENT',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luis'
    }
  });

  // ─── 6. Crear Reservas de Prueba para Hoy ──────────────────
  console.log('📅 Creando Reservas de prueba...');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await prisma.booking.createMany({
    data: [
      {
        tenantId: tenant.id,
        clientId: client1.id,
        professionalId: businessOwner.professional!.id,
        serviceId: srvCorte.id,
        locationId: tenant.locations[0].id,
        date: today,
        startTime: '09:00',
        endTime: '09:30',
        totalPrice: 15,
        status: 'COMPLETED',
      },
      {
        tenantId: tenant.id,
        clientId: client2.id,
        professionalId: staff1.professional!.id,
        serviceId: srvBarba.id,
        locationId: tenant.locations[0].id,
        date: today,
        startTime: '10:30',
        endTime: '10:50',
        totalPrice: 10,
        status: 'IN_PROGRESS',
      },
      {
        tenantId: tenant.id,
        clientId: client1.id,
        professionalId: staff2.professional!.id,
        serviceId: srvColor.id,
        locationId: tenant.locations[1].id,
        date: today,
        startTime: '15:00',
        endTime: '17:00',
        totalPrice: 60,
        status: 'CONFIRMED',
      }
    ]
  });

  console.log('✨ Base de datos poblada exitosamente con datos falsos.');
  console.log('───────────────────────────────────────────────────────');
  console.log('Para iniciar sesión puedes usar la contraseña "password123" y los siguientes correos:');
  console.log('👑 Super Admin:          admin@glowup.com');
  console.log('🏢 Dueño de Negocio:     carlos@misalon.com');
  console.log('💇 Staff:                miguel@misalon.com');
  console.log('✂️ Prof. Independiente:   roberto@relax.com');
  console.log('👤 Cliente:              ana@cliente.com');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
