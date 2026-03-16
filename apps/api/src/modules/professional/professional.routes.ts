import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import prisma from '@glowup/database';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { tenantId } = req;
    const where = tenantId ? { tenantId, isActive: true } : { isActive: true };
    const professionals = await prisma.professional.findMany({
      where,
      include: {
        user: { select: { name: true, email: true, avatar: true } },
        location: { select: { name: true, address: true } },
        services: { include: { service: true } },
        _count: { select: { bookings: true, reviews: true } },
      },
    });
    res.json({ success: true, data: professionals });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const pro = await prisma.professional.findUnique({
      where: { id: req.params.id },
      include: {
        user: { select: { name: true, email: true, avatar: true } },
        location: true,
        services: { include: { service: true } },
        schedules: { where: { isActive: true } },
        reviews: { take: 10, orderBy: { createdAt: 'desc' }, include: { client: { select: { name: true, avatar: true } } } },
        _count: { select: { bookings: true, reviews: true } },
      },
    });
    res.json({ success: true, data: pro });
  } catch (error) { next(error); }
});

router.post('/', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    const pro = await prisma.professional.create({
      data: { ...req.body, tenantId: req.tenantId },
    });
    res.status(201).json({ success: true, data: pro });
  } catch (error) { next(error); }
});

router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const pro = await prisma.professional.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: pro });
  } catch (error) { next(error); }
});

export default router;
