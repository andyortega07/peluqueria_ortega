import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolePermissionService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.rolePermission.findMany({
      orderBy: [{ role_id: 'asc' }, { permission_id: 'asc' }],
      take: 100,
      include: { role: true, permission: true },
    });
  }

  async findOne(ids: string[]) {
    const [firstId, secondId] = ids;
    const record = await this.prisma.rolePermission.findUnique({
      where: {
        role_id_permission_id: {
          role_id: BigInt(firstId),
          permission_id: BigInt(secondId),
        },
      },
      include: { role: true, permission: true },
    });
    if (record === null) throw new NotFoundException('Permiso del rol no encontrado');
    return record;
  }

  create(dto: CreateRolePermissionDto) {
    return this.prisma.rolePermission.create({
      data: toPrismaData(dto) as Prisma.RolePermissionUncheckedCreateInput,
      include: { role: true, permission: true },
    });
  }

  async update(ids: string[], dto: UpdateRolePermissionDto) {
    const [firstId, secondId] = ids;
    await this.findOne(ids);
    return this.prisma.rolePermission.update({
      where: {
        role_id_permission_id: {
          role_id: BigInt(firstId),
          permission_id: BigInt(secondId),
        },
      },
      data: toPrismaData(dto) as Prisma.RolePermissionUncheckedUpdateInput,
      include: { role: true, permission: true },
    });
  }

  async remove(ids: string[]) {
    const [firstId, secondId] = ids;
    await this.findOne(ids);
    await this.prisma.rolePermission.delete({
      where: {
        role_id_permission_id: {
          role_id: BigInt(firstId),
          permission_id: BigInt(secondId),
        },
      },
    });
    return { message: 'Permiso del rol eliminado correctamente' };
  }
}

