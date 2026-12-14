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
@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: BigInt(id), deleted_at: null },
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
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);
    const { password, ...userFields } = dto;
    const data = toPrismaData(userFields) as Prisma.UserUncheckedUpdateInput;
    if (password !== undefined) {
      data.password_hash = await this.hashPassword(password);
    }

    return this.prisma.user.update({
      where: { id: BigInt(id) },
      data,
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
    });
    if (user === null) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    if (user.is_active === false) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    if (user.deleted_at !== null) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const [scheme, salt, storedHash] = user.password_hash.split(':');
    if (scheme !== 'scrypt') {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    if (salt === undefined || storedHash === undefined) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const suppliedHash = (await scryptAsync(dto.password, salt, 64)) as Buffer;
    const expectedHash = Buffer.from(storedHash, 'hex');
    if (expectedHash.length === suppliedHash.length) {
      if (timingSafeEqual(expectedHash, suppliedHash) === false) {
        throw new UnauthorizedException('Correo o contraseña incorrectos');
      }
    } else {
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

