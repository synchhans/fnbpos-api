import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'owner@fnbpos.local',
    description: 'Email yang terdaftar sebagai akun login',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Password123!',
    minLength: 6,
    description: 'Password akun',
  })
  @IsString()
  @MinLength(6)
  password!: string;
}
