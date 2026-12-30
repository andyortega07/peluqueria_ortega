import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from './dto/booking-status.enum';
import { CancellationSolution } from './dto/cancellation-solution.enum';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { toPrismaData } from '../prisma/prisma-data.mapper';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.booking.findMany({
      where: { deleted_at: null },
      orderBy: { id: 'asc' },
      take: 100,
    });
  }

  findOne(id: number) {
    return this.prisma.booking.findUnique({
      where: { id: id },
    });
  }

  async create(dto: CreateBookingDto) {
    const userId = Number(dto.userId);
    const serviceId = Number(dto.serviceId);
    const employeeId = dto.employeeId ? Number(dto.employeeId) : null;
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);

    if (endsAt <= startsAt) {
      throw new BadRequestException(
        'La hora de fin debe ser posterior a la de inicio',
      );
    }

    const user = await this.prisma.user.findFirst({
      where: { id: userId, deleted_at: null, is_active: true },
    });
    if (user === null)
      throw new NotFoundException('El usuario debe estar registrado');

    const service = await this.prisma.service.findFirst({
      where: { id: serviceId, deleted_at: null, is_active: true },
    });
    if (service === null) throw new NotFoundException('El servicio no existe');

    if (employeeId !== null) {
      const employee = await this.prisma.employee.findFirst({
        where: { id: employeeId, deleted_at: null, is_active: true },
      });
      if (employee === null)
        throw new NotFoundException('El empleado no existe');

      const employeeService = await this.prisma.employeeService.findUnique({
        where: {
          employee_id_service_id: {
            employee_id: employeeId,
            service_id: serviceId,
          },
        },
      });
      if (employeeService === null) {
        throw new BadRequestException('El empleado no realiza este servicio');
      }

      const schedule = await this.prisma.schedule.findFirst({
        where: {
          employee_id: employeeId,
          day_of_week: startsAt.getUTCDay(),
          deleted_at: null,
          valid_from: { lte: startsAt },
          OR: [{ valid_until: null }, { valid_until: { gte: startsAt } }],
        },
      });
      if (schedule === null)
        throw new BadRequestException('El empleado no trabaja ese día');

      const startMinutes =
        startsAt.getUTCHours() * 60 + startsAt.getUTCMinutes();
      const endMinutes = endsAt.getUTCHours() * 60 + endsAt.getUTCMinutes();
      const scheduleStart =
        schedule.start_time.getUTCHours() * 60 +
        schedule.start_time.getUTCMinutes();
      const scheduleEnd =
        schedule.end_time.getUTCHours() * 60 +
        schedule.end_time.getUTCMinutes();
      if (startMinutes < scheduleStart || endMinutes > scheduleEnd) {
        throw new BadRequestException(
          'La reserva está fuera del horario del empleado',
        );
      }

      const overlappingBooking = await this.prisma.booking.findFirst({
        where: {
          employee_id: employeeId,
          deleted_at: null,
          status: { not: 'cancelled' },
          starts_at: { lt: endsAt },
          ends_at: { gt: startsAt },
        },
      });
      if (overlappingBooking !== null) {
        throw new BadRequestException(
          'El empleado ya tiene una reserva en ese horario',
        );
      }
    }

    const depositAmount = (Number(service.price) * 0.1).toFixed(2);
    return this.prisma.$transaction(async (transaction) => {
      const booking = await transaction.booking.create({
        data: {
          user_id: userId,
          employee_id: employeeId,
          service_id: serviceId,
          starts_at: startsAt,
          ends_at: endsAt,
          agreed_price: service.price,
          deposit_percentage: 10,
          deposit_amount: depositAmount,
        },
      });

      await transaction.payment.create({
        data: {
          booking_id: booking.id,
          amount: depositAmount,
          is_deposit: true,
        },
      });
      return booking;
    });
  }

  async update(id: number, dto: UpdateBookingDto) {
    const currentBooking = await this.prisma.booking.findUnique({
      where: { id },
    });
    if (currentBooking === null)
      throw new NotFoundException('La reserva no existe');

    if (dto.serviceId === null) {
      throw new BadRequestException('La reserva debe tener un servicio');
    }

    let employeeId: number | null =
      currentBooking.employee_id === null
        ? null
        : Number(currentBooking.employee_id);
    if (dto.employeeId !== undefined) {
      employeeId = dto.employeeId === null ? null : Number(dto.employeeId);
    }
    const startsAt = dto.startsAt
      ? new Date(dto.startsAt)
      : currentBooking.starts_at;
    const endsAt = dto.endsAt ? new Date(dto.endsAt) : currentBooking.ends_at;
    const serviceId =
      dto.serviceId === undefined
        ? currentBooking.service_id === null
          ? null
          : Number(currentBooking.service_id)
        : Number(dto.serviceId);

    if (endsAt <= startsAt) {
      throw new BadRequestException(
        'La hora de fin debe ser posterior a la de inicio',
      );
    }

    if (employeeId !== null) {
      if (serviceId === null) {
        throw new BadRequestException('La reserva debe tener un servicio');
      }
      const employeeService = await this.prisma.employeeService.findUnique({
        where: {
          employee_id_service_id: {
            employee_id: employeeId,
            service_id: serviceId,
          },
        },
      });
      if (employeeService === null) {
        throw new BadRequestException('El empleado no realiza este servicio');
      }

      const schedule = await this.prisma.schedule.findFirst({
        where: {
          employee_id: employeeId,
          day_of_week: startsAt.getUTCDay(),
          deleted_at: null,
          valid_from: { lte: startsAt },
          OR: [{ valid_until: null }, { valid_until: { gte: startsAt } }],
        },
      });
      if (schedule === null) {
        throw new BadRequestException('El empleado no trabaja ese día');
      }

      const startMinutes =
        startsAt.getUTCHours() * 60 + startsAt.getUTCMinutes();
      const endMinutes = endsAt.getUTCHours() * 60 + endsAt.getUTCMinutes();
      const scheduleStart =
        schedule.start_time.getUTCHours() * 60 +
        schedule.start_time.getUTCMinutes();
      const scheduleEnd =
        schedule.end_time.getUTCHours() * 60 +
        schedule.end_time.getUTCMinutes();
      if (startMinutes < scheduleStart || endMinutes > scheduleEnd) {
        throw new BadRequestException(
          'La reserva está fuera del horario del empleado',
        );
      }

      const overlap = await this.prisma.booking.findFirst({
        where: {
          id: { not: id },
          employee_id: employeeId,
          deleted_at: null,
          status: { not: BookingStatus.CANCELLED },
          starts_at: { lt: endsAt },
          ends_at: { gt: startsAt },
        },
      });
      if (overlap !== null) {
        throw new BadRequestException(
          'El empleado ya tiene una reserva en ese horario',
        );
      }
    }

    if (dto.status === BookingStatus.CANCELLED) {
      const twoHoursBefore =
        currentBooking.starts_at.getTime() - 2 * 60 * 60 * 1000;
      if (Date.now() > twoHoursBefore) {
        throw new BadRequestException(
          'No se puede cancelar dentro de las dos horas previas',
        );
      }
      if (!dto.cancellationReason || !dto.cancellationReason.trim()) {
        throw new BadRequestException('La cancelación requiere un motivo');
      }
      if (
        dto.cancellationSolution !== CancellationSolution.REFUND &&
        dto.cancellationSolution !== CancellationSolution.RESCHEDULE
      ) {
        throw new BadRequestException(
          'La cancelación requiere una solución válida',
        );
      }
      dto.cancelledAt = new Date().toISOString();
    }

    return this.prisma.booking.update({
      where: { id: id },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: toPrismaData(dto),
    });
  }

  remove(id: number) {
    return this.prisma.booking.update({
      where: { id: id },
      data: { deleted_at: new Date() },
    });
  }
}
