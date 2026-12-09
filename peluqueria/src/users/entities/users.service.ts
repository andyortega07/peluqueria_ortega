import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { CrudService, toPrismaData } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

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
export class UserService extends CrudService {
  constructor(private readonly database: PrismaService) {
    super(database, {
      model: 'user',
      softDelete: true,
      include: userRelations,
    });
  }

  override async create(dto: object): Promise<unknown> {
    const input = dto as Record<string, unknown>;
    const { password, ...userFields } = input;
    const passwordHash = await this.hashPassword(String(password));
    return this.database.user.create({
      data: {
        ...toPrismaData(userFields),
        password_hash: passwordHash,
      } as Prisma.UserUncheckedCreateInput,
      include: {
        employee: true,
        user_roles: { include: { role: true } },
      },
    });
  }

  override async update(
    identifier: string | string[],
    dto: object,
  ): Promise<unknown> {
    await this.findOne(identifier);
    const input = dto as Record<string, unknown>;
    const { password, ...userFields } = input;
    const data = toPrismaData(userFields);
    if (password !== undefined) {
      if (typeof password !== 'string') {
        throw new BadRequestException('La contraseña debe ser texto');
      }
      data.password_hash = await this.hashPassword(password);
    }
    return this.database.user.update({
      where: {
        id: BigInt(Array.isArray(identifier) ? identifier[0] : identifier),
      },
      data,
      include: {
        employee: true,
        user_roles: { include: { role: true } },
      },
    });
  }

  async login(dto: { email: string; password: string }): Promise<unknown> {
    const user = await this.database.user.findUnique({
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
    const salt = randomBytes(16).toString('hex');
    const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
    return `scrypt:${salt}:${derivedKey.toString('hex')}`;
  }
}
