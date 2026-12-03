import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

type User = {
  id: string;
  email: string;
  name: string;
  id_role: string;
};

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(AuthenticationRegistry) registry: AuthenticationRegistry,
  ) {
    super({ realm: 'my-api' });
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

const toUser = (row: any): User => ({
  id: row.id,
  email: row.email,
  name: row.name,
  id_role: row.id_role,
});