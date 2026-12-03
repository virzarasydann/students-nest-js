import { PasswordHasher } from '@nestjs/authentication';
import { describe, expect, it } from 'vitest';
import { BcryptPasswordHasher } from './bcrypt-password-hasher.js';

describe('BcryptPasswordHasher', () => {
  const hasher = new BcryptPasswordHasher();

  it('hash menghasilkan format bcrypt $2 dengan cost 10', async () => {
    const encoded = await hasher.hash('password123');
    expect(encoded).toMatch(/^\$2[aby]\$10\$/);
    expect(encoded).toHaveLength(60);
    expect(hasher.needsRehash(encoded)).toBe(false);
  });

  it('verify menerima password yang benar dan menolak yang salah', async () => {
    const encoded = await hasher.hash('password123');
    await expect(hasher.verify('password123', encoded)).resolves.toBe(true);
    await expect(hasher.verify('bukanpassword', encoded)).resolves.toBe(false);
  });

  it('verify tanpa hash (user tak dikenal) selalu false', async () => {
    await expect(hasher.verify('password123', undefined)).resolves.toBe(false);
  });

  it('hash scrypt lama tetap bisa diverifikasi dan ditandai needsRehash', async () => {
    const legacy = new PasswordHasher({ logN: 10 });
    const oldHash = await legacy.hash('password123');
    expect(oldHash.startsWith('$scrypt$')).toBe(true);
    await expect(hasher.verify('password123', oldHash)).resolves.toBe(true);
    await expect(hasher.verify('salah', oldHash)).resolves.toBe(false);
    expect(hasher.needsRehash(oldHash)).toBe(true);
  });
});
