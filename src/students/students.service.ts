import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { Student } from './entities/student.entity.js';
import { randomUUID } from 'crypto';


@Injectable()
export class StudentsService {
  private studentsList: Student[] = [];
  create(createStudentDto: CreateStudentDto): Student {
    const student: Student = {
      id: randomUUID(),
      name: createStudentDto.name,
      email: createStudentDto.email,
      major: createStudentDto.major,
    };
    this.studentsList.push(student);
    return student;
  }

  findAll(): Student[] {
    return this.studentsList
  }

  findOne(id: string): Student {
    const student = this.studentsList.find((t) => t.id === id);
    if (!student) {
      throw new NotFoundException(`Student dengan id ${id} tidak ditemukan`);
    }

    return student;
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    const student = this.findOne(id);
    Object.assign(student, updateStudentDto);

    return student;
  }

  remove(id: string) {
    const student = this.findOne(id);
    this.studentsList = this.studentsList.filter((t) => t.id !== student.id);
  }
}
