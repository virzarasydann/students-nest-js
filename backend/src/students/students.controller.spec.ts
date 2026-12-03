import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, beforeEach, vi, type Mock } from 'vitest';
import { StudentsController } from './students.controller.js';
import { StudentsService } from './students.service.js';

const safe = { id: '1', name: 'Ana', email: 'a@b.c', major: 'RPL' };

describe('StudentsController', () => {
  let controller: StudentsController;
  let service: { create: Mock; findAll: Mock; findOne: Mock; update: Mock; remove: Mock };

  beforeEach(async () => {
    service = { create: vi.fn(), findAll: vi.fn(), findOne: vi.fn(), update: vi.fn(), remove: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudentsController],
      providers: [{ provide: StudentsService, useValue: service }],
    }).compile();

    controller = module.get<StudentsController>(StudentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create delegates to the service', async () => {
    service.create.mockResolvedValue(safe);
    const dto = { name: 'Ana', email: 'a@b.c', major: 'RPL', password: 'password123' };
    await expect(controller.create(dto)).resolves.toEqual(safe);
  });

  it('findAll delegates to the service', async () => {
    service.findAll.mockResolvedValue([safe]);
    await expect(controller.findAll()).resolves.toEqual([safe]);
  });
});
