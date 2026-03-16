import { Router } from 'express';
import { BookingController } from './booking.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();
const controller = new BookingController();

router.get('/', authenticate, controller.getAll);
router.get('/availability', controller.getAvailability);
router.get('/:id', authenticate, controller.getById);
router.post('/', authenticate, controller.create);
router.patch('/:id/status', authenticate, controller.updateStatus);
router.patch('/:id/cancel', authenticate, controller.cancel);

export default router;
