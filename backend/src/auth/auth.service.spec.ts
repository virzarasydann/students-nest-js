import { TokenService } from '@nestjs/authentication';
import { UnauthorizedException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, beforeEach, vi, type Mock } from 'vitest';
import { AuthService } from './auth.service.js';
import { CredentialsService } from './credentials.service.js';
import { StudentsService } from '../students/students.service.js';

const user = { id: '1', email: 'a@b.c', name: 'Ana', major: 'RPL' };
const tokenPair = { accessToken: 'access', refreshToken: 'refresh', expiresIn: 900 };

describe('AuthService', () => {
  let service: AuthService;
  let credentials: { verify: Mock };
  let tokens: { issue: Mock };
  let students: { create: Mock };

  beforeEach(async () => {
    credentials = { verify: vi.fn() };
    tokens = { issue: vi.fn() };
    students = { create: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: CredentialsService, useValue: credentials },
        { provide: TokenService, useValue: tokens },
        { provide: StudentsService, useValue: students },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('login returns tokens for valid credentials', async () => {
    credentials.verify.mockResolvedValue(user);
    tokens.issue.mockResolvedValue(tokenPair);
    await expect(service.login({ email: 'a@b.c', password: 'password123' })).resolves.toEqual(tokenPair);
    expect(tokens.issue).toHaveBeenCalledWith('1', { method: 'password' });
  });

  it('login rejects invalid credentials', async () => {
    credentials.verify.mockResolvedValue(null);
    await expect(service.login({ email: 'a@b.c', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
  });

  it('register creates a student through StudentsService', async () => {
    students.create.mockResolvedValue(user);
    const dto = { name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'password123' };
    await expect(service.register(dto)).resolves.toEqual(user);
    expect(students.create).toHaveBeenCalledWith(dto);
  });
});
