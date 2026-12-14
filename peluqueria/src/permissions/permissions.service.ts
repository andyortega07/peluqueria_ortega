import { Injectable } from '@nestjs/common';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PermissionService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.permission.findMany();
  }

  findOne(id: number) {
    return this.prisma.permission.findUnique({ where: { id: id } });
  }

  create(dto: CreatePermissionDto) {
    return this.prisma.permission.create({
      data: dto,
    });
  }

  update(id: number, dto: UpdatePermissionDto) {
    return this.prisma.permission.update({
      where: { id: id },
      data: dto,
    });
  }

  remove(id: number) {
    return this.prisma.permission.delete({ where: { id: id } });
  }
}
