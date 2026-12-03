import { PasswordHasher } from '@nestjs/authentication';
import { Injectable, type Provider } from '@nestjs/common';
import bcrypt from 'bcryptjs';

const ROUNDS = 10;
const BCRYPT_FORMAT = /^\$2[aby]\$\d{2}\$/;

let dummyHash: Promise<string> | undefined;

/**
 * Pengganti PasswordHasher bawaan @nestjs/authentication (scrypt) agar hash
 * yang tersimpan adalah bcrypt asli ($2b$...), sesuai slide Praktik 1.
 *
 * Hash lama berformat $scrypt$ tetap bisa diverifikasi (didelegasikan ke
 * hasher bawaan), jadi akun yang terdaftar sebelum penggantian ini tetap
 * bisa login; hash baru selalu bcrypt. needsRehash() menandai hash non-bcrypt
 * dan bcrypt dengan cost != 10 sebagai perlu dibuat ulang.
 */
@Injectable()
export class BcryptPasswordHasher {
  private readonly legacyScrypt = new PasswordHasher();

  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, ROUNDS);
  }

  async verify(password: string, encoded?: string): Promise<boolean> {
    if (!encoded) {
      // Samakan waktu respons untuk email tak dikenal, seperti hasher bawaan.
      dummyHash ??= bcrypt.hash('dummy password for timing equalisation', ROUNDS);
      await bcrypt.compare(password, await dummyHash).catch(() => false);
      return false;
    }
    if (encoded.startsWith('$scrypt$')) {
      return this.legacyScrypt.verify(password, encoded);
    }
    if (!BCRYPT_FORMAT.test(encoded)) {
      return false;
    }
    try {
      return await bcrypt.compare(password, encoded);
    } catch {
      return false;
    }
  }

  needsRehash(encoded?: string): boolean {
    if (!encoded || !BCRYPT_FORMAT.test(encoded)) {
      return true;
    }
    return Number(encoded.split('$')[2]) !== ROUNDS;
  }
}

/** Daftarkan provider ini di module yang memakai PasswordHasher untuk menimpanya. */
export const bcryptPasswordHasherProvider: Provider = {
  provide: PasswordHasher,
  useClass: BcryptPasswordHasher,
};
