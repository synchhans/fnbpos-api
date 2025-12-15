import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class AuthUserDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid', nullable: true, required: false })
  outletId!: string | null;

  @ApiProperty()
  name!: string;

  @ApiProperty({ example: 'owner@fnbpos.local' })
  email!: string;

  @ApiProperty({ enum: Role, enumName: 'Role' })
  role!: Role;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  updatedAt!: Date;
}

export class LoginResponseDto {
  @ApiProperty({ description: 'JWT Bearer token' })
  accessToken!: string;

  @ApiProperty({ type: AuthUserDto })
  user!: AuthUserDto;
}

export class MePayloadDto {
  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ enum: Role, enumName: 'Role' })
  role!: Role;

  @ApiProperty({ format: 'uuid', nullable: true, required: false })
  outletId!: string | null;
}

export class MeResponseDto {
  @ApiProperty({ type: MePayloadDto })
  data!: MePayloadDto;
}
