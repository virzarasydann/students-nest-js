import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { bcryptPasswordHasherProvider } from './bcrypt-password-hasher.js';
import { StudentsModule } from '../students/students.module.js';

@Module({
  imports: [StudentsModule],
  controllers: [AuthController],
  providers: [AuthService, CredentialsService, JwtAuth, bcryptPasswordHasherProvider],
})
export class AuthModule {}
