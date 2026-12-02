import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto.js';
import {
  IsString,
  IsOptional,
  isDateString,
  MaxLength,
  MinLength,
  IsIn,
  IsDateString,
  IsEmail,
} from 'class-validator';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
  @IsString()
  @MinLength(3, { message: 'Nama harus 3' })
  name: string;

  @IsEmail({}, { message: 'Email harus ada @' })
  email: string;

  @IsString()
  major: string;
}
