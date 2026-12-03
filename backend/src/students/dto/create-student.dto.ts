import {
  IsString,
  IsOptional,
  isDateString,
  MaxLength,
  MinLength,
  IsIn,
  IsDateString,
  IsEmail
} from 'class-validator';
export class CreateStudentDto {
 @IsString()
 @MinLength(3, {message: 'Nama harus 3'})
 name: string;

 @IsEmail({}, {message: "Email harus ada @"})
 email: string;

 @IsString()
    major: string;

@IsString()
    passwordHash: string;
}
