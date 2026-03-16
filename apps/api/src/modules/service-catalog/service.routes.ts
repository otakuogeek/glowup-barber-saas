import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import prisma from '@glowup/database';
import { createServiceSchema } from '@glowup/shared';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const where = req.tenantId ? { tenantId: req.tenantId, isActive: true } : { isActive: true };
    const services = await prisma.service.findMany({ where, orderBy: { category: 'asc' } });
    res.json({ success: true, data: services });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: req.params.id },
      include: { professionals: { include: { professional: { include: { user: { select: { name: true, avatar: true } } } } } } },
    });
    res.json({ success: true, data: service });
  } catch (error) { next(error); }
});

router.post('/', authenticate, authorize('BUSINESS_OWNER', 'PROFESSIONAL', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    const data = createServiceSchema.parse(req.body);
    const service = await prisma.service.create({ data: { ...data, tenantId: req.tenantId! } });
    res.status(201).json({ success: true, data: service });
  } catch (error) { next(error); }
});

router.put('/:id', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    const service = await prisma.service.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: service });
  } catch (error) { next(error); }
});

router.delete('/:id', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), async (req, res, next) => {
  try {
    await prisma.service.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ success: true, data: { message: 'Servicio desactivado' } });
  } catch (error) { next(error); }
});

export default router;
