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

export class LoginDto {


   
    @IsEmail({}, {message: "Email harus ada @"})
    email: string;
   
    @IsString()
    password: string;
}
