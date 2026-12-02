import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class StudentsService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  create(createStudentDto: CreateStudentDto) {
    return this.prisma.db.orm.public.Student.create({
      name: createStudentDto.name,
      email: createStudentDto.email,
      major: createStudentDto.major,
    });
  }

  findAll() {
    return this.prisma.db.orm.public.Student.all();
  }

  async findOne(id: string) {
    const student = await this.prisma.db.orm.public.Student.whereUnique({ id }).first();
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    const student = await this.prisma.db.orm.public.Student.where({ id }).update({
      ...updateStudentDto,
    });
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
    return student;
  }

  async remove(id: string) {
    const student = await this.prisma.db.orm.public.Student.where({ id }).delete();
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }
  }
}