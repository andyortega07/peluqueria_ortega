import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.role.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  async findOne(id: string) {
    const role = await this.prisma.role.findFirst({
      where: { id: BigInt(id), deleted_at: null },
    });
    if (role === null) throw new NotFoundException('Rol no encontrado');
    return role;
  }

  create(dto: CreateRoleDto) {
    return this.prisma.role.create({
      data: toPrismaData(dto) as Prisma.RoleUncheckedCreateInput,
    });
  }

  async update(id: string, dto: UpdateRoleDto) {
    await this.findOne(id);
    return this.prisma.role.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.RoleUncheckedUpdateInput,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.role.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Rol eliminado correctamente' };
  }
}
