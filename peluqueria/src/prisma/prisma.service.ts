import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { config } from 'dotenv';
import { resolve } from 'node:path';

// npm ejecuta los scripts desde la raíz del backend. Si el proceso hereda una
// variable vacía, usa el valor parseado del .env en vez de tratarla como válida.
const envResult = config({ path: resolve(process.cwd(), '.env'), quiet: true });
const connectionString =
  process.env.DATABASE_URL?.trim() || envResult.parsed?.DATABASE_URL?.trim();
if (!connectionString) {
  throw new Error(
    'DATABASE_URL no está configurada. Revisa el archivo .env de la raíz del backend.',
  );
}

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({ adapter: new PrismaPg({ connectionString }) });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
