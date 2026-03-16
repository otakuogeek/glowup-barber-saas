import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import prisma from '@glowup/database';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const where = req.tenantId ? { tenantId: req.tenantId, isActive: true } : {};
    const locations = await prisma.location.findMany({
      where,
      include: { _count: { select: { professionals: true, bookings: true } } },
    });
    res.json({ success: true, data: locations });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const location = await prisma.location.findUnique({
      where: { id: req.params.id },
      include: {
        professionals: { where: { isActive: true }, include: { user: { select: { name: true, avatar: true } } } },
        schedules: { where: { isActive: true } },
      },
    });
    res.json({ success: true, data: location });
  } catch (error) { next(error); }
});

router.post('/', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    const location = await prisma.location.create({ data: { ...req.body, tenantId: req.tenantId! } });
    res.status(201).json({ success: true, data: location });
  } catch (error) { next(error); }
});

router.put('/:id', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    const location = await prisma.location.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: location });
  } catch (error) { next(error); }
});

export default router;
