import { PasswordHasher } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { toUser, type User } from './jwt-auth.provider.js';

@Injectable()
export class CredentialsService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(PasswordHasher) private readonly passwordHasher: PasswordHasher,
  ) {}

  async verify(email: string, password: string): Promise<User | null> {
    const row = await this.prisma.db.orm.public.Student
      .where({ email })
      .first();
    // Verify against the dummy hash when the student is unknown, so timing does not reveal which emails exist.
    const valid = await this.passwordHasher.verify(password, row?.password);
    return row && valid ? toUser(row) : null;
  }
}
