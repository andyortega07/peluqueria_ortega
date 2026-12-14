import { Injectable } from '@nestjs/common';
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

  findOne(id: number) {
    return this.prisma.auditLog.findUnique({
      where: { id: id },
    });
  }

  create(dto: CreateAuditLogDto) {
    return this.prisma.auditLog.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(id: number, dto: UpdateAuditLogDto) {
    return this.prisma.auditLog.update({
      where: { id: id },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(id: number) {
    return this.prisma.auditLog.delete({ where: { id: id } });
  }
}
