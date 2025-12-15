import {
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginResponseDto } from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    let user;
    try {
      user = await this.prisma.user.findUnique({ where: { email } });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientInitializationError ||
        (err instanceof Prisma.PrismaClientKnownRequestError &&
          (err.code === 'P1001' || err.code === 'ECONNREFUSED'))
      ) {
        throw new ServiceUnavailableException(
          'Database is not available. Please try again shortly.',
        );
      }
      throw err;
    }

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    // Jangan expose passwordHash
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async login(email: string, password: string): Promise<LoginResponseDto> {
    const user = await this.validateUser(email, password);

    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      role: user.role,
      outletId: user.outletId ?? null,
    });

    return { accessToken, user };
  }
}
