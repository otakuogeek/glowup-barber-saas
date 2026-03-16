---
description: Cómo crear un nuevo módulo de API
---
# Crear un Nuevo Módulo de API

Este workflow describe cómo agregar un nuevo módulo REST al backend siguiendo el patrón establecido.

## Estructura de Archivos

Crear los siguientes archivos en `apps/api/src/modules/{nombre-modulo}/`:

```
nombre-modulo/
├── nombre-modulo.routes.ts       # Definición de rutas
├── nombre-modulo.controller.ts   # Controladores HTTP
├── nombre-modulo.service.ts      # Lógica de negocio
└── nombre-modulo.types.ts        # Tipos específicos (opcional)
```

## 1. Crear el archivo de rutas

```typescript
// nombre-modulo.routes.ts
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import { NombreModuloController } from './nombre-modulo.controller';

const router = Router();
const controller = new NombreModuloController();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', authenticate, controller.create);
router.patch('/:id', authenticate, controller.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'BUSINESS_OWNER'), controller.delete);

export default router;
```

## 2. Crear el controlador

```typescript
// nombre-modulo.controller.ts
import { Request, Response, NextFunction } from 'express';
import { NombreModuloService } from './nombre-modulo.service';

const service = new NombreModuloService();

export class NombreModuloController {
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.findAll(req.query);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.findById(req.params.id);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.create(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await service.update(req.params.id, req.body);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await service.delete(req.params.id);
      res.json({ success: true, data: { message: 'Eliminado correctamente' } });
    } catch (error) {
      next(error);
    }
  };
}
```

## 3. Crear el servicio

```typescript
// nombre-modulo.service.ts
import prisma from '@glowup/database';
import { createError } from '../../middleware/errorHandler';

export class NombreModuloService {
  async findAll(query: Record<string, unknown>) {
    // Implementar lógica de búsqueda con paginación
    return prisma.nombreModelo.findMany({
      take: Number(query.limit) || 20,
      skip: (Number(query.page || 1) - 1) * Number(query.limit || 20),
    });
  }

  async findById(id: string) {
    const result = await prisma.nombreModelo.findUnique({ where: { id } });
    if (!result) {
      throw createError(404, 'NOT_FOUND', 'Recurso no encontrado');
    }
    return result;
  }

  async create(data: unknown) {
    return prisma.nombreModelo.create({ data: data as any });
  }

  async update(id: string, data: unknown) {
    return prisma.nombreModelo.update({ where: { id }, data: data as any });
  }

  async delete(id: string) {
    return prisma.nombreModelo.delete({ where: { id } });
  }
}
```

## 4. Registrar el módulo en app.ts

Agregar la importación y el registro de ruta en `apps/api/src/app.ts`:

```typescript
import nombreModuloRoutes from './modules/nombre-modulo/nombre-modulo.routes';

// Dentro de la configuración de rutas:
app.use('/api/v1/nombre-modulo', nombreModuloRoutes);
```

## 5. (Opcional) Agregar validadores Zod

Si el módulo necesita validación de entrada, agregar esquemas en `packages/shared/src/validators/index.ts`:

```typescript
export const createNombreModuloSchema = z.object({
  name: z.string().min(2, 'El nombre es obligatorio'),
  // ... otros campos
});
```

## Notas Importantes

- Todos los mensajes de error deben estar en **español**
- Usar inyección de inquilino (`req.tenantId`) para consultas multi-inquilino
- Agregar middleware `authenticate` en rutas protegidas
- Agregar middleware `authorize` con roles permitidos
- Seguir la convención de respuesta: `{ success: boolean, data?: T, message?: string, error?: { code, message } }`
