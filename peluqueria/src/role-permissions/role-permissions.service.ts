import { Injectable } from '@nestjs/common';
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
    });
  }

  findOne(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.rolePermission.findUnique({
      where: {
        role_id_permission_id: {
          role_id: firstId,
          permission_id: secondId,
        },
      },
    });
  }

  create(dto: CreateRolePermissionDto) {
    return this.prisma.rolePermission.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(ids: number[], dto: UpdateRolePermissionDto) {
    const [firstId, secondId] = ids;
    return this.prisma.rolePermission.update({
      where: {
        role_id_permission_id: {
          role_id: firstId,
          permission_id: secondId,
        },
      },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(ids: number[]) {
    const [firstId, secondId] = ids;
    return this.prisma.rolePermission.delete({
      where: {
        role_id_permission_id: {
          role_id: firstId,
          permission_id: secondId,
        },
      },
    });
  }
}
