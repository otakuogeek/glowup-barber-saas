import { Request, Response, NextFunction } from 'express';
import prisma from '@glowup/database';
import { createTenantSchema } from '@glowup/shared';
import { createError } from '../../middleware/errorHandler';

export class TenantController {
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 20, type } = req.query;
      const skip = (Number(page) - 1) * Number(limit);
      const where = type ? { type: type as string, status: 'ACTIVE' as const } : { status: 'ACTIVE' as const };

      const [tenants, total] = await Promise.all([
        prisma.tenant.findMany({
          where,
          skip,
          take: Number(limit),
          select: { id: true, name: true, slug: true, logo: true, type: true, description: true },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.tenant.count({ where }),
      ]);

      res.json({
        success: true,
        data: tenants,
        meta: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
      });
    } catch (error) { next(error); }
  };

  getBySlug = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const tenant = await prisma.tenant.findUnique({
        where: { slug: req.params.slug },
        include: {
          locations: { where: { isActive: true } },
          services: { where: { isActive: true } },
          professionals: { where: { isActive: true }, include: { user: { select: { name: true, avatar: true } } } },
        },
      });
      if (!tenant) throw createError(404, 'TENANT_NOT_FOUND', 'Negocio no encontrado');
      res.json({ success: true, data: tenant });
    } catch (error) { next(error); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = createTenantSchema.parse(req.body);
      const existing = await prisma.tenant.findUnique({ where: { slug: data.slug } });
      if (existing) throw createError(409, 'SLUG_EXISTS', 'Este identificador ya está en uso');

      const tenant = await prisma.tenant.create({ data: { ...data, status: 'TRIAL' } });

      // Actualizar rol del usuario a DUEÑO DEL NEGOCIO
      if (req.userId) {
        await prisma.user.update({ where: { id: req.userId }, data: { role: 'BUSINESS_OWNER' } });
      }

      res.status(201).json({ success: true, data: tenant });
    } catch (error) { next(error); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const tenant = await prisma.tenant.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: tenant });
    } catch (error) { next(error); }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.tenant.update({ where: { id: req.params.id }, data: { status: 'CANCELLED' } });
      res.json({ success: true, data: { message: 'Inquilino desactivado' } });
    } catch (error) { next(error); }
  };
}
