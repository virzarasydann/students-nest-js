import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { StudentsModule } from './students/students.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    AuthenticationModule.forRootAsync({
      useFactory: () => ({
        accessToken: {
          key: process.env.JWT_SECRET!,
          issuer: 'students-api',
          audience: 'students-app',
          ttl: '15m',
        },
        // Satu refresh token hidup 7 hari (default library: 30 hari).
        // Keluarga token hasil rotasi tetap dibatasi absoluteTtl bawaan (90 hari).
        refreshToken: {
          ttl: '7d',
        },
      }),
    }),
    StudentsModule,
    PrismaModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
