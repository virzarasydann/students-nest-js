import { IsOptional, IsString } from 'class-validator';

export class LogoutDto {
  /** Refresh token perangkat ini. Kosongkan untuk logout dari semua perangkat. */
  @IsOptional()
  @IsString()
  refreshToken?: string;
}
