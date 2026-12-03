import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';
import { describe, expect, it, vi } from 'vitest';
import { RolesGuard } from './roles.guard.js';

const contextWith = (user?: object) =>
  ({
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  }) as unknown as ExecutionContext;

const guardWith = (roles?: string[]) =>
  new RolesGuard({ getAllAndOverride: vi.fn().mockReturnValue(roles) } as unknown as Reflector);

describe('RolesGuard', () => {
  it('meloloskan endpoint tanpa @Roles untuk user login mana pun', () => {
    expect(guardWith(undefined).canActivate(contextWith({ role: 'student' }))).toBe(true);
  });

  it('meloloskan admin ke endpoint @Roles(admin)', () => {
    expect(guardWith(['admin']).canActivate(contextWith({ role: 'admin' }))).toBe(true);
  });

  it('menolak student dari endpoint @Roles(admin) dengan 403', () => {
    expect(() => guardWith(['admin']).canActivate(contextWith({ role: 'student' }))).toThrow(ForbiddenException);
  });

  it('menolak request tanpa user', () => {
    expect(() => guardWith(['admin']).canActivate(contextWith(undefined))).toThrow(ForbiddenException);
  });
});
