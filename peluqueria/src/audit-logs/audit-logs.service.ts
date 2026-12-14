import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { UpdateAuditLogDto } from './dto/update-audit-log.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditLogService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.auditLog.findMany({
      orderBy: { occurred_at: 'desc' },
      take: 100,

    });
  }

  async findOne(id: string) {
    const record = await this.prisma.auditLog.findFirst({
      where: { id: BigInt(id) },

    });
    if (record === null) throw new NotFoundException('Registro de auditoría no encontrado');
    return record;
  }

  create(dto: CreateAuditLogDto) {
    return this.prisma.auditLog.create({
      data: toPrismaData(dto) as Prisma.AuditLogUncheckedCreateInput,

    });
  }

  async update(id: string, dto: UpdateAuditLogDto) {
    return this.prisma.auditLog.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.AuditLogUncheckedUpdateInput,

    });
  }

  async remove(id: string) {
    await this.prisma.auditLog.delete({ where: { id: BigInt(id) } });
    return { message: 'Registro de auditoría eliminado correctamente' };
  }
}

