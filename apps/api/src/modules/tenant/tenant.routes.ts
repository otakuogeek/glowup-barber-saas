import { Router } from 'express';
import { TenantController } from './tenant.controller';
import { authenticate, authorize } from '../../middleware/auth';

const router = Router();
const controller = new TenantController();

router.get('/', controller.getAll);
router.get('/:slug', controller.getBySlug);
router.post('/', authenticate, controller.create);
router.put('/:id', authenticate, authorize('BUSINESS_OWNER', 'SUPER_ADMIN'), controller.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN'), controller.delete);

export default router;
