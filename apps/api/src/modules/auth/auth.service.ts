import bcrypt from 'bcryptjs';
import prisma from '@glowup/database';
import { generateToken } from '../../middleware/auth';
import { createError } from '../../middleware/errorHandler';
import type { LoginInput, RegisterInput } from '@glowup/shared';

export class AuthService {
  async register(data: RegisterInput) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw createError(409, 'EMAIL_EXISTS', 'Ya existe una cuenta con este correo electrónico');
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
        role: data.role || 'CLIENT',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar: true,
      },
    });

    const token = generateToken({
      userId: user.id,
      role: user.role,
      email: user.email,
    });

    return { user, token };
  }

  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user || !user.password) {
      throw createError(401, 'INVALID_CREDENTIALS', 'Correo o contraseña incorrectos');
    }

    const isValid = await bcrypt.compare(data.password, user.password);
    if (!isValid) {
      throw createError(401, 'INVALID_CREDENTIALS', 'Correo o contraseña incorrectos');
    }

    const token = generateToken({
      userId: user.id,
      role: user.role,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
      token,
    };
  }

  async socialLogin(provider: string, accessToken: string) {
    // Verificar token con el proveedor (Google/Facebook)
    let providerProfile: { email: string; name: string; avatar?: string; providerId: string };

    if (provider === 'google') {
      providerProfile = await this.verifyGoogleToken(accessToken);
    } else if (provider === 'facebook') {
      providerProfile = await this.verifyFacebookToken(accessToken);
    } else {
      throw createError(400, 'INVALID_PROVIDER', 'Proveedor de autenticación no soportado');
    }

    // Buscar o crear usuario
    let user = await prisma.user.findUnique({
      where: { email: providerProfile.email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email: providerProfile.email,
          name: providerProfile.name,
          avatar: providerProfile.avatar,
          role: 'CLIENT',
          emailVerified: new Date(),
          accounts: {
            create: {
              type: 'oauth',
              provider,
              providerAccountId: providerProfile.providerId,
              access_token: accessToken,
            },
          },
        },
      });
    }

    const token = generateToken({
      userId: user.id,
      role: user.role,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
      token,
    };
  }

  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        avatar: true,
        role: true,
        createdAt: true,
        professional: {
          select: {
            id: true,
            displayName: true,
            bio: true,
            tenantId: true,
            isIndependent: true,
          },
        },
      },
    });

    if (!user) {
      throw createError(404, 'USER_NOT_FOUND', 'Usuario no encontrado');
    }

    return user;
  }

  async updateProfile(userId: string, data: Partial<{ name: string; phone: string; avatar: string }>) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        phone: data.phone,
        avatar: data.avatar,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        avatar: true,
        role: true,
      },
    });
  }

  private async verifyGoogleToken(accessToken: string) {
    const response = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const data = await response.json();
    return {
      email: data.email,
      name: data.name,
      avatar: data.picture,
      providerId: data.sub,
    };
  }

  private async verifyFacebookToken(accessToken: string) {
    const response = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${accessToken}`
    );
    const data = await response.json();
    return {
      email: data.email,
      name: data.name,
      avatar: data.picture?.data?.url,
      providerId: data.id,
    };
  }
}
