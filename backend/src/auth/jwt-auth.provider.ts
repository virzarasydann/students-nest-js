import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export type Role = 'student' | 'admin';

export type User = {
  id: string;
  email: string;
  name: string;
  major: string;
  role: Role;
};

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(AuthenticationRegistry) registry: AuthenticationRegistry,
  ) {
    super({ realm: 'students-api' });
    registry.registerProvider(this);
  }

  async validate({ sub }: JwtClaims) {
    if (!sub) return null;
    const row = await this.prisma.db.orm.public.Student
      .whereUnique({ id: sub })
      .first();
    return row ? toUser(row) : null;
  }
}

export const toUser = (row: any): User => ({
  id: row.id,
  email: row.email,
  name: row.name,
  major: row.major,
  // Kolom role di model Student (bukan model baru). Baris lama tanpa role = student.
  role: row.role ?? 'student',
});
