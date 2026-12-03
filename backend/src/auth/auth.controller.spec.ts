import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, beforeEach, vi, type Mock } from 'vitest';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

const user = { id: '1', email: 'a@b.c', name: 'Ana', major: 'RPL' };
const tokenPair = { accessToken: 'access', refreshToken: 'refresh', expiresIn: 900 };

describe('AuthController', () => {
  let controller: AuthController;
  let auth: { login: Mock; register: Mock; refresh: Mock; logout: Mock };

  beforeEach(async () => {
    auth = { login: vi.fn(), register: vi.fn(), refresh: vi.fn(), logout: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: auth }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('register returns the safe student', async () => {
    auth.register.mockResolvedValue(user);
    const dto = { name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'password123' };
    await expect(controller.register(dto)).resolves.toEqual(user);
  });

  it('login returns the token pair', async () => {
    auth.login.mockResolvedValue(tokenPair);
    await expect(controller.login({ email: 'a@b.c', password: 'password123' })).resolves.toEqual(tokenPair);
  });

  it('refresh returns a new token pair', async () => {
    auth.refresh.mockResolvedValue(tokenPair);
    await expect(controller.refresh({ refreshToken: 'refresh' })).resolves.toEqual(tokenPair);
    expect(auth.refresh).toHaveBeenCalledWith('refresh');
  });

  it('logout delegates with the current user id and refresh token', async () => {
    auth.logout.mockResolvedValue({ message: 'Logout berhasil' });
    await expect(controller.logout(user as never, { refreshToken: 'refresh' })).resolves.toEqual({ message: 'Logout berhasil' });
    expect(auth.logout).toHaveBeenCalledWith('1', 'refresh');
  });

  it('me returns the current user', () => {
    expect(controller.me(user)).toEqual(user);
  });
});
