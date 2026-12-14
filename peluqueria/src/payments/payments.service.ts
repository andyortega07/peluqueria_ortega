import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.payment.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
      include: { booking: true }
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.payment.findFirst({
      where: { id: BigInt(id), deleted_at: null },
      include: { booking: true }
    });
    if (record === null) throw new NotFoundException('Pago no encontrado');
    return record;
  }

  create(dto: CreatePaymentDto) {
    return this.prisma.payment.create({
      data: toPrismaData(dto) as Prisma.PaymentUncheckedCreateInput,
      include: { booking: true }
    });
  }

  async update(id: string, dto: UpdatePaymentDto) {
    await this.findOne(id);
    return this.prisma.payment.update({
      where: { id: BigInt(id) },
      data: toPrismaData(dto) as Prisma.PaymentUncheckedUpdateInput,
      include: { booking: true }
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.payment.update({
      where: { id: BigInt(id) },
      data: { deleted_at: new Date() },
    });
    return { message: 'Pago eliminado correctamente' };
  }
}

