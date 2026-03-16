import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import prisma from '@glowup/database';
import { scheduleSchema } from '@glowup/shared';

const router = Router();

router.get('/:professionalId', async (req, res, next) => {
  try {
    const schedules = await prisma.schedule.findMany({
      where: { professionalId: req.params.professionalId, isActive: true },
      orderBy: { dayOfWeek: 'asc' },
    });
    res.json({ success: true, data: schedules });
  } catch (error) { next(error); }
});

router.post('/', authenticate, async (req, res, next) => {
  try {
    const data = scheduleSchema.parse(req.body);
    const schedule = await prisma.schedule.create({
      data: { ...data, professionalId: req.body.professionalId, locationId: req.body.locationId },
    });
    res.status(201).json({ success: true, data: schedule });
  } catch (error) { next(error); }
});

router.post('/bulk', authenticate, async (req, res, next) => {
  try {
    const { professionalId, locationId, schedules } = req.body;
    
    // Eliminar horarios existentes
    await prisma.schedule.deleteMany({ where: { professionalId } });
    
    // Crear nuevos horarios
    const created = await prisma.schedule.createMany({
      data: schedules.map((s: { dayOfWeek: number; startTime: string; endTime: string; breakStart?: string; breakEnd?: string }) => ({
        ...s, professionalId, locationId,
      })),
    });
    
    res.status(201).json({ success: true, data: { count: created.count } });
  } catch (error) { next(error); }
});

router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const schedule = await prisma.schedule.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: schedule });
  } catch (error) { next(error); }
});

router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    await prisma.schedule.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { message: 'Horario eliminado' } });
  } catch (error) { next(error); }
});

export default router;
