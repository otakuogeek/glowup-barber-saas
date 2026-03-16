import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';

const authService = new AuthService();

export class AuthController {
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await authService.register(req.body);
      res.status(201).json({ success: true, data: result, message: 'Cuenta creada exitosamente' });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await authService.login(req.body);
      res.json({ success: true, data: result, message: 'Sesión iniciada exitosamente' });
    } catch (error) {
      next(error);
    }
  };

  socialLogin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { provider, accessToken } = req.body;
      const result = await authService.socialLogin(provider, accessToken);
      res.json({ success: true, data: result, message: 'Autenticación social exitosa' });
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await authService.getProfile(req.userId!);
      res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await authService.updateProfile(req.userId!, req.body);
      res.json({ success: true, data: user, message: 'Perfil actualizado exitosamente' });
    } catch (error) {
      next(error);
    }
  };
}
