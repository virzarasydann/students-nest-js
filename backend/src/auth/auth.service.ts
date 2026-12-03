import { RefreshTokenError, TokenService } from '@nestjs/authentication';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateStudentDto } from '../students/dto/create-student.dto.js';
import { StudentsService } from '../students/students.service.js';
import { CredentialsService } from './credentials.service.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject(CredentialsService) private readonly credentialsService: CredentialsService,
    @Inject(TokenService) private readonly tokenService: TokenService,
    @Inject(StudentsService) private readonly studentsService: StudentsService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.credentialsService.verify(dto.email, dto.password);
    if (!user) {
      throw new UnauthorizedException('Email atau password salah');
    }
    return this.tokenService.issue(user.id, { method: 'password' });
  }

  async refresh(refreshToken: string) {
    try {
      return await this.tokenService.refresh(refreshToken);
    } catch (err) {
      if (err instanceof RefreshTokenError) {
        throw new UnauthorizedException('Refresh token tidak valid atau sudah kedaluwarsa');
      }
      throw err;
    }
  }

  async logout(userId: string, refreshToken?: string) {
    if (refreshToken) {
      // Token tidak dikenal pun tetap dianggap berhasil (RFC 7009): jangan bocorkan validitasnya.
      await this.tokenService.revoke(refreshToken);
    } else {
      await this.tokenService.revokeAll(userId);
    }
    return { message: 'Logout berhasil' };
  }

  register(dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }
}
