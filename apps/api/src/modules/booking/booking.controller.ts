import { Request, Response, NextFunction } from 'express';
import prisma from '@glowup/database';
import { createBookingSchema } from '@glowup/shared';
import { calculateEndTime, generateTimeSlots } from '@glowup/shared';
import { createError } from '../../middleware/errorHandler';

export class BookingController {
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 20, status, date } = req.query;
      const skip = (Number(page) - 1) * Number(limit);
      
      const where: Record<string, unknown> = {};
      if (req.tenantId) where.tenantId = req.tenantId;
      if (req.userRole === 'CLIENT') where.clientId = req.userId;
      if (req.userRole === 'STAFF' || req.userRole === 'PROFESSIONAL') where.professionalId = req.userId;
      if (status) where.status = status;
      if (date) where.date = new Date(date as string);

      const [bookings, total] = await Promise.all([
        prisma.booking.findMany({
          where,
          skip,
          take: Number(limit),
          include: {
            service: { select: { name: true, duration: true, price: true, category: true } },
            professional: { select: { displayName: true, user: { select: { avatar: true } } } },
            client: { select: { name: true, avatar: true, phone: true } },
            location: { select: { name: true, address: true } },
          },
          orderBy: { date: 'desc' },
        }),
        prisma.booking.count({ where }),
      ]);

      res.json({
        success: true,
        data: bookings,
        meta: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
      });
    } catch (error) { next(error); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const booking = await prisma.booking.findUnique({
        where: { id: req.params.id },
        include: {
          service: true,
          professional: { include: { user: { select: { name: true, avatar: true } } } },
          client: { select: { name: true, avatar: true, phone: true, email: true } },
          location: true,
          review: true,
        },
      });
      if (!booking) throw createError(404, 'BOOKING_NOT_FOUND', 'Reserva no encontrada');
      res.json({ success: true, data: booking });
    } catch (error) { next(error); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = createBookingSchema.parse(req.body);
      
      // Obtener servicio para duración y precio
      const service = await prisma.service.findUnique({ where: { id: data.serviceId } });
      if (!service) throw createError(404, 'SERVICE_NOT_FOUND', 'Servicio no encontrado');

      // Verificar precio personalizado
      const proService = await prisma.professionalService.findFirst({
        where: { professionalId: data.professionalId, serviceId: data.serviceId },
      });

      const duration = proService?.customDuration || service.duration;
      const price = proService?.customPrice || service.price;
      const endTime = calculateEndTime(data.startTime, duration);

      // Verificar disponibilidad
      const conflicting = await prisma.booking.findFirst({
        where: {
          professionalId: data.professionalId,
          date: new Date(data.date),
          status: { in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS'] },
          OR: [
            { startTime: { lt: endTime }, endTime: { gt: data.startTime } },
          ],
        },
      });

      if (conflicting) {
        throw createError(409, 'SLOT_UNAVAILABLE', 'Este horario no está disponible');
      }

      const booking = await prisma.booking.create({
        data: {
          tenantId: data.tenantId,
          clientId: req.userId!,
          professionalId: data.professionalId,
          serviceId: data.serviceId,
          locationId: data.locationId,
          date: new Date(data.date),
          startTime: data.startTime,
          endTime,
          totalPrice: price,
          isHomeVisit: data.isHomeVisit,
          clientLatitude: data.clientLatitude,
          clientLongitude: data.clientLongitude,
          clientAddress: data.clientAddress,
          notes: data.notes,
          status: 'PENDING',
        },
        include: {
          service: { select: { name: true } },
          professional: { select: { displayName: true } },
        },
      });

      res.status(201).json({ success: true, data: booking });
    } catch (error) { next(error); }
  };

  getAvailability = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { professionalId, date, serviceId } = req.query;
      if (!professionalId || !date) {
        throw createError(400, 'MISSING_PARAMS', 'Se requieren professionalId y date');
      }

      const dayOfWeek = new Date(date as string).getDay();

      // Obtener horario del profesional para ese día
      const schedule = await prisma.schedule.findFirst({
        where: { professionalId: professionalId as string, dayOfWeek, isActive: true },
      });

      if (!schedule) {
        return res.json({ success: true, data: { slots: [], message: 'No hay horario configurado para este día' } });
      }

      // Obtener duración del servicio
      let duration = 30;
      if (serviceId) {
        const service = await prisma.service.findUnique({ where: { id: serviceId as string } });
        if (service) duration = service.duration;
      }

      // Generar todos los horarios posibles
      const allSlots = generateTimeSlots(
        schedule.startTime, schedule.endTime, 30,
        schedule.breakStart || undefined, schedule.breakEnd || undefined
      );

      // Obtener reservas existentes para ese día
      const existingBookings = await prisma.booking.findMany({
        where: {
          professionalId: professionalId as string,
          date: new Date(date as string),
          status: { in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS'] },
        },
        select: { startTime: true, endTime: true },
      });

      // Marcar horarios como disponibles/no disponibles
      const slots = allSlots.map(slot => {
        const slotEnd = calculateEndTime(slot, duration);
        const isBooked = existingBookings.some(booking =>
          slot < booking.endTime && slotEnd > booking.startTime
        );
        return { time: slot, endTime: slotEnd, isAvailable: !isBooked };
      });

      res.json({ success: true, data: { slots, schedule } });
    } catch (error) { next(error); }
  };

  updateStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { status } = req.body;
      const booking = await prisma.booking.update({
        where: { id: req.params.id },
        data: { status },
      });
      res.json({ success: true, data: booking });
    } catch (error) { next(error); }
  };

  cancel = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { reason } = req.body;
      const booking = await prisma.booking.update({
        where: { id: req.params.id },
        data: {
          status: 'CANCELLED',
          cancelledBy: req.userId,
          cancelReason: reason,
          cancelledAt: new Date(),
        },
      });
      res.json({ success: true, data: booking });
    } catch (error) { next(error); }
  };
}
