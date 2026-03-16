import { Request, Response, NextFunction } from 'express';
import prisma from '@glowup/database';
import { createError } from './errorHandler';

// Extender Request de Express para incluir info del inquilino
declare global {
  namespace Express {
    interface Request {
      tenantId?: string;
      tenantSlug?: string;
    }
  }
}

/**
 * Middleware para resolver inquilino desde:
 * 1. Header X-Tenant-ID
 * 2. Header X-Tenant-Slug
 * 3. Subdominio del hostname
 * 4. Parámetro de consulta ?tenant=slug
 */
export async function tenantResolver(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let tenantId = req.headers['x-tenant-id'] as string;
    let tenantSlug = req.headers['x-tenant-slug'] as string;

    // Intentar subdominio
    if (!tenantId && !tenantSlug) {
      const host = req.hostname;
      const parts = host.split('.');
      if (parts.length > 2) {
        tenantSlug = parts[0];
      }
    }

    // Intentar parámetro de consulta
    if (!tenantId && !tenantSlug) {
      tenantSlug = req.query.tenant as string;
    }

    if (!tenantId && !tenantSlug) {
      // Permitir solicitudes sin inquilino para ciertas rutas
      return next();
    }

    const tenant = await prisma.tenant.findFirst({
      where: tenantId
        ? { id: tenantId, status: 'ACTIVE' }
        : { slug: tenantSlug, status: 'ACTIVE' },
    });

    if (!tenant) {
      throw createError(404, 'TENANT_NOT_FOUND', 'Negocio no encontrado o inactivo');
    }

    req.tenantId = tenant.id;
    req.tenantSlug = tenant.slug;

    next();
  } catch (error) {
    next(error);
  }
}
