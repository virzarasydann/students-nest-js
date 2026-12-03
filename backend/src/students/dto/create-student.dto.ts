import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @MinLength(3, { message: 'Nama harus 3' })
  name: string;

  @IsEmail({}, { message: 'Email harus ada @' })
  email: string;

  @IsString()
  major: string;

  @IsString()
  @MinLength(8, { message: 'Password minimal 8 karakter' })
  password: string;
}
