import { PasswordHasher } from '@nestjs/authentication';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

type SafeStudent = {
  id: string;
  email: string;
  name: string;
  major: string;
  role: string;
};

@Injectable()
export class StudentsService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
  ) {}

  async create(dto: CreateStudentDto) {
    const password = await this.passwordHasher.hash(dto.password);
    const student = await this.prisma.db.orm.public.Student.create({
      name: dto.name,
      email: dto.email,
      major: dto.major,
      password,
    });
    return toSafeStudent(student);
  }

  async findAll() {
    const students = await this.prisma.db.orm.public.Student.all();
    return students.map(toSafeStudent);
  }

  async findOne(id: string) {
    const student = await this.prisma.db.orm.public.Student.whereUnique({ id }).first();
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return toSafeStudent(student);
  }

  async update(id: string, dto: UpdateStudentDto) {
    const { password, ...rest } = dto;
    const data: { name?: string; email?: string; major?: string; password?: string } = { ...rest };
    if (password) {
      data.password = await this.passwordHasher.hash(password);
    }
    const student = await this.prisma.db.orm.public.Student.where({ id }).update(data);
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return toSafeStudent(student);
  }

  async remove(id: string) {
    const student = await this.prisma.db.orm.public.Student.where({ id }).delete();
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
  }
}

const toSafeStudent = (row: any): SafeStudent => ({
  id: row.id,
  email: row.email,
  name: row.name,
  major: row.major,
  role: row.role ?? 'student',
});
