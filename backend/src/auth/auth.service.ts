import { Inject, Injectable } from '@nestjs/common';
import { CreateStudentDto } from '../students/dto/create-student.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuthService {
    constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}
    login(dto: CreateStudentDto) {
        
    }


    register(createStudentDto: CreateStudentDto) {
      return this.prisma.db.orm.public.Student.create({
        name: createStudentDto.name,
        email: createStudentDto.email,
          major: createStudentDto.major,
        password: createStudentDto.passwordHash
      });
    }
}
