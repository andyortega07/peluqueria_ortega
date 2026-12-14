import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PermissionService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.permission.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.permission.findFirst({
      where: { id: BigInt(id), deleted_at: null }
    });
    if (record === null) throw new NotFoundException('Permiso no encontrado');
    return record;
  }

  create(dto: CreatePermissionDto) {
    return this.prisma.permission.create({
      data: toPrismaData(dto) as Prisma.PermissionUncheckedCreateInput
    });
  }

  async update(id: string, dto: UpdatePermissionDto) {
    await this.findOne(id);
    return this.prisma.permission.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.PermissionUncheckedUpdateInput
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.permission.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Permiso eliminado correctamente' };
  }
}

