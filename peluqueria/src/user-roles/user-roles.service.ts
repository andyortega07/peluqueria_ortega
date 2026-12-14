import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserRoleService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.userRole.findMany({
      orderBy: [{ user_id: 'asc' }, { role_id: 'asc' }],
      take: 100,

    });
  }

  async findOne(ids: string[]) {
    const [firstId, secondId] = ids;
    const record = await this.prisma.userRole.findUnique({
      where: {
        user_id_role_id: {
          user_id: BigInt(firstId),
          role_id: BigInt(secondId),
        },
      },

    });
    if (record === null) throw new NotFoundException('Asignación de rol de usuario no encontrado');
    return record;
  }

  create(dto: CreateUserRoleDto) {
    return this.prisma.userRole.create({
      data: toPrismaData(dto) as Prisma.UserRoleUncheckedCreateInput,

    });
  }

  async update(ids: string[], dto: UpdateUserRoleDto) {
    const [firstId, secondId] = ids;
    return this.prisma.userRole.update({
      where: {
        user_id_role_id: {
          user_id: BigInt(firstId),
          role_id: BigInt(secondId),
        },
      },
      data: toPrismaData(dto) as Prisma.UserRoleUncheckedUpdateInput,

    });
  }

  async remove(ids: string[]) {
    const [firstId, secondId] = ids;
    await this.prisma.userRole.delete({
      where: {
        user_id_role_id: {
          user_id: BigInt(firstId),
          role_id: BigInt(secondId),
        },
      },
    });
    return { message: 'Asignación de rol de usuario eliminado correctamente' };
  }
}

