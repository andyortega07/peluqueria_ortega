import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

const scryptAsync = promisify(scrypt);
const userRelations = {
  employee: {
    include: {
      employee_services: { include: { service: true } },
      schedules: true,
      bookings: {
        include: { service: true, payments: true, rescheduled_to: true },
      },
      user_roles: {
        include: {
          role: {
            include: { role_permissions: { include: { permission: true } } },
          },
        },
      },
      audit_logs: true,
    },
  },
  user_roles: {
    include: {
      role: {
        include: { role_permissions: { include: { permission: true } } },
      },
    },
  },
  assigned_user_roles: {
    include: {
      role: {
        include: { role_permissions: { include: { permission: true } } },
      },
    },
  },
  bookings: {
    include: {
      employee: true,
      service: true,
      payments: true,
      rescheduled_to: true,
    },
  },
  audit_logs: true,
};

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
      include: userRelations,
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: userRelations,
    });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async create(dto: CreateUserDto) {
    const passwordHash = await this.hashPassword(dto.password);
    return this.prisma.user.create({
      data: {
        ...toPrismaData(dto) as Prisma.UserUncheckedCreateInput,
        password_hash: passwordHash,
      },
      include: {
        employee: true,
        user_roles: { include: { role: true } },
      },
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);
    const { password, ...userFields } = dto;
    const data = toPrismaData(userFields) as Prisma.UserUncheckedUpdateInput;
    if (password !== undefined) data.password_hash = await this.hashPassword(password);

    return this.prisma.user.update({
      where: { id: BigInt(id) },
      data,
      include: {
        employee: true,
        user_roles: { include: { role: true } },
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.user.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Usuario eliminado correctamente' };
  }

  async login(dto: LoginUserDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: userRelations,
    });
    if (!user || !user.is_active || user.deleted_at) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const [scheme, salt, storedHash] = user.password_hash.split(':');
    if (scheme !== 'scrypt' || !salt || !storedHash) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const suppliedHash = (await scryptAsync(dto.password, salt, 64)) as Buffer;
    const expectedHash = Buffer.from(storedHash, 'hex');
    if (
      expectedHash.length !== suppliedHash.length ||
      !timingSafeEqual(expectedHash, suppliedHash)
    ) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    return user;
  }

  private async hashPassword(password: string): Promise<string> {
    if (password.length < 8) {
      throw new BadRequestException('La contraseña debe tener al menos 8 caracteres');
    }
    const salt = randomBytes(16).toString('hex');
    const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
    return `scrypt:${salt}:${derivedKey.toString('hex')}`;
  }
}

