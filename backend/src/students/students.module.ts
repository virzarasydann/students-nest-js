import { Module } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { StudentsController } from './students.controller.js';
import { bcryptPasswordHasherProvider } from '../auth/bcrypt-password-hasher.js';

@Module({
  controllers: [StudentsController],
  providers: [StudentsService, bcryptPasswordHasherProvider],
  exports: [StudentsService],
})
export class StudentsModule {}
