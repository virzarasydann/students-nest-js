import { PasswordHasher } from '@nestjs/authentication';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, beforeEach, vi, type Mock } from 'vitest';
import { StudentsService } from './students.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

const row = { id: '1', name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'hashed' };
const safe = { id: '1', name: 'Ana', email: 'a@b.c', major: 'RPL', role: 'student' };

describe('StudentsService', () => {
  let service: StudentsService;
  let first: Mock;
  let update: Mock;
  let student: { all: Mock; create: Mock; whereUnique: Mock; where: Mock };
  let hasher: { hash: Mock; verify: Mock };

  beforeEach(async () => {
    first = vi.fn();
    update = vi.fn();
    const remove = vi.fn();
    student = {
      all: vi.fn(),
      create: vi.fn(),
      whereUnique: vi.fn().mockReturnValue({ first }),
      where: vi.fn().mockReturnValue({ update, delete: remove }),
    };
    hasher = { hash: vi.fn(), verify: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentsService,
        { provide: PrismaService, useValue: { db: { orm: { public: { Student: student } } } } },
        { provide: PasswordHasher, useValue: hasher },
      ],
    }).compile();

    service = module.get<StudentsService>(StudentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create hashes the password and strips it from the result', async () => {
    hasher.hash.mockResolvedValue('hashed');
    student.create.mockResolvedValue(row);
    const dto = { name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'password123' };
    await expect(service.create(dto)).resolves.toEqual(safe);
    expect(hasher.hash).toHaveBeenCalledWith('password123');
    expect(student.create).toHaveBeenCalledWith({ name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'hashed' });
  });

  it('findAll strips passwords', async () => {
    student.all.mockResolvedValue([row]);
    await expect(service.findAll()).resolves.toEqual([safe]);
  });

  it('findOne throws when the student is missing', async () => {
    first.mockResolvedValue(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('update leaves the stored password alone when none is sent', async () => {
    update.mockResolvedValue(row);
    await expect(service.update('1', { major: 'TI' })).resolves.toEqual(safe);
    expect(update).toHaveBeenCalledWith({ major: 'TI' });
    expect(hasher.hash).not.toHaveBeenCalled();
  });
});
