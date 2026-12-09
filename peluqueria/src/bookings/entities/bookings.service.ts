import { Injectable } from '@nestjs/common';
import { CrudService } from '../../common/crud.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class BookingService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, {
      model: 'booking',
      softDelete: true,
      include: {
        user: {
          select: { id: true, first_name: true, last_name: true, email: true },
        },
        employee: true,
        service: true,
        payments: true,
        rescheduled_to: true,
      },
    });
  }
}
