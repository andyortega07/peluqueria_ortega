import { Injectable } from '@nestjs/common';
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
    });
  }

  findOne(id: number) {
    return this.prisma.payment.findUnique({
      where: { id: id },
    });
  }

  create(dto: CreatePaymentDto) {
    return this.prisma.payment.create({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  update(id: number, dto: UpdatePaymentDto) {
    return this.prisma.payment.update({
      where: { id: id },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(id: number) {
    return this.prisma.payment.update({
      where: { id: id },
      data: { deleted_at: new Date() },
    });
  }
}
