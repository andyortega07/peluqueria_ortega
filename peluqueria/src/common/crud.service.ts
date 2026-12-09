import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CrudOptions {
  model: string;
  idFields?: string[];
  softDelete?: boolean;
  include?: Record<string, unknown>;
}

interface PrismaDelegate {
  findMany(args: Record<string, unknown>): Promise<unknown[]>;
  findUnique(args: Record<string, unknown>): Promise<unknown>;
  create(args: Record<string, unknown>): Promise<unknown>;
  update(args: Record<string, unknown>): Promise<unknown>;
  delete(args: Record<string, unknown>): Promise<unknown>;
}

export function toPrismaData(input: object): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, raw] of Object.entries(input)) {
    if (raw === undefined) continue;
    const field = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    if (raw === null) {
      result[field] = null;
    } else if (field === 'id' || field.endsWith('_id')) {
      result[field] = BigInt(raw as string | number);
    } else if (
      [
        'starts_at',
        'ends_at',
        'cancelled_at',
        'paid_at',
        'created_at',
        'updated_at',
      ].includes(field)
    ) {
      result[field] = new Date(raw as string | number);
    } else if (['valid_from', 'valid_until'].includes(field)) {
      result[field] = new Date(`${String(raw).slice(0, 10)}T00:00:00.000Z`);
    } else if (['start_time', 'end_time'].includes(field)) {
      result[field] = new Date(`1970-01-01T${String(raw)}Z`);
    } else {
      result[field] = raw;
    }
  }
  return result;
}

export abstract class CrudService {
  protected constructor(
    protected readonly prisma: PrismaService,
    private readonly options: CrudOptions,
  ) {}

  private delegate(): PrismaDelegate {
    const client = this.prisma as unknown as Record<string, unknown>;
    return client[this.options.model] as PrismaDelegate;
  }

  private activeWhere(): Record<string, unknown> {
    return this.options.softDelete ? { deleted_at: null } : {};
  }

  private uniqueWhere(identifier: string | string[]): Record<string, unknown> {
    const fields = this.options.idFields ?? ['id'];
    const values = Array.isArray(identifier) ? identifier : [identifier];
    if (fields.length !== values.length)
      throw new NotFoundException('Registro no encontrado');
    const compound = Object.fromEntries(
      fields.map((field, index) => [field, BigInt(values[index])]),
    );
    return fields.length === 1 ? compound : { [fields.join('_')]: compound };
  }

  async findAll(): Promise<unknown[]> {
    return await this.delegate().findMany({
      where: this.activeWhere(),
      ...(this.options.include ? { include: this.options.include } : {}),
      orderBy:
        this.options.idFields?.length === 2
          ? this.options.idFields.map((field) => ({ [field]: 'asc' }))
          : { [this.options.idFields?.[0] ?? 'id']: 'asc' },
      take: 100,
    });
  }

  async findOne(identifier: string | string[]): Promise<unknown> {
    const record = (await this.delegate().findUnique({
      where: this.uniqueWhere(identifier),
      ...(this.options.include ? { include: this.options.include } : {}),
    })) as Record<string, unknown> | null;
    if (!record || (this.options.softDelete && record.deleted_at !== null)) {
      throw new NotFoundException('Registro no encontrado');
    }
    return record;
  }

  async create(dto: object): Promise<unknown> {
    return await this.delegate().create({
      data: toPrismaData(dto),
      ...(this.options.include ? { include: this.options.include } : {}),
    });
  }

  async update(identifier: string | string[], dto: object): Promise<unknown> {
    await this.findOne(identifier);
    return await this.delegate().update({
      where: this.uniqueWhere(identifier),
      data: toPrismaData(dto),
      ...(this.options.include ? { include: this.options.include } : {}),
    });
  }

  async remove(identifier: string | string[]): Promise<{ message: string }> {
    await this.findOne(identifier);
    if (this.options.softDelete) {
      await this.delegate().update({
        where: this.uniqueWhere(identifier),
        data: { deleted_at: new Date() },
      });
    } else {
      await this.delegate().delete({ where: this.uniqueWhere(identifier) });
    }
    return { message: 'Registro eliminado correctamente' };
  }
}
