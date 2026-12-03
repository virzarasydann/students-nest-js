import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email harus ada @' })
  email: string;

  @IsString()
  password: string;
}
