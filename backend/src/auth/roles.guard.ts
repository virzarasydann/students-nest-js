import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { User } from './jwt-auth.provider.js';
import { ROLES_KEY } from './roles.decorator.js';

/**
 * Jalan SETELAH AuthenticationGuard global dari @nestjs/authentication:
 * guard itu yg memvalidasi JWT dan mencerminkan hasilnya ke request.user.
 * AuthenticationContext sengaja kosong di dalam guard, jadi baca request.user.
 * Tanpa @Roles() di endpoint, guard ini meloloskan user login mana pun.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required?.length) return true;

    const user = context.switchToHttp().getRequest<{ user?: User }>().user;
    if (user && required.includes(user.role ?? 'student')) return true;
    throw new ForbiddenException('Akses ditolak: role tidak mencukupi');
  }
}
