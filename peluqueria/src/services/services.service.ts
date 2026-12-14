import { Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.service.findMany();
  }

  findOne(id: number) {
    return this.prisma.service.findUnique({ where: { id: id } });
  }

  create(dto: CreateServiceDto) {
    return this.prisma.service.create({
      data: dto,
    });
  }

  update(id: number, dto: UpdateServiceDto) {
    return this.prisma.service.update({
      where: { id: id },
      data: dto,
    });
  }

  remove(id: number) {
    return this.prisma.service.delete({ where: { id: id } });
  }
}
