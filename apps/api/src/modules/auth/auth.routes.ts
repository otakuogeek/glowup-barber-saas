import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authRateLimiter } from '../../middleware/rateLimiter';
import { authenticate } from '../../middleware/auth';

const router = Router();
const controller = new AuthController();

router.post('/register', authRateLimiter, controller.register);
router.post('/login', authRateLimiter, controller.login);
router.post('/social', authRateLimiter, controller.socialLogin);
router.get('/me', authenticate, controller.getProfile);
router.put('/me', authenticate, controller.updateProfile);

export default router;
