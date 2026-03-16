import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import prisma from '@glowup/database';
import { createReviewSchema } from '@glowup/shared';
import { createError } from '../../middleware/errorHandler';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { professionalId, tenantId: queryTenantId } = req.query;
    const tenantId = req.tenantId || queryTenantId;
    const where: Record<string, unknown> = {};
    if (tenantId) where.tenantId = tenantId;
    if (professionalId) where.professionalId = professionalId;

    const reviews = await prisma.review.findMany({
      where,
      include: {
        client: { select: { name: true, avatar: true } },
        professional: { select: { displayName: true } },
        booking: { select: { service: { select: { name: true } }, date: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    // Calcular promedio
    const avg = reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    res.json({ success: true, data: { reviews, average: Math.round(avg * 10) / 10, total: reviews.length } });
  } catch (error) { next(error); }
});

router.post('/', authenticate, async (req, res, next) => {
  try {
    const data = createReviewSchema.parse(req.body);
    
    // Verificar que la reserva pertenece al usuario y está completada
    const booking = await prisma.booking.findUnique({ where: { id: data.bookingId } });
    if (!booking) throw createError(404, 'BOOKING_NOT_FOUND', 'Reserva no encontrada');
    if (booking.clientId !== req.userId) throw createError(403, 'FORBIDDEN', 'Esta no es tu reserva');
    if (booking.status !== 'COMPLETED') throw createError(400, 'BOOKING_NOT_COMPLETED', 'Solo puedes reseñar reservas completadas');

    const review = await prisma.review.create({
      data: {
        bookingId: data.bookingId,
        clientId: req.userId!,
        professionalId: booking.professionalId,
        tenantId: booking.tenantId,
        rating: data.rating,
        comment: data.comment,
      },
    });

    res.status(201).json({ success: true, data: review });
  } catch (error) { next(error); }
});

router.patch('/:id/respond', authenticate, async (req, res, next) => {
  try {
    const { response } = req.body;
    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: { response },
    });
    res.json({ success: true, data: review });
  } catch (error) { next(error); }
});

export default router;
