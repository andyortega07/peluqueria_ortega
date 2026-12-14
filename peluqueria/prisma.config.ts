import { config } from 'dotenv';
import { resolve } from 'node:path';
import { defineConfig } from 'prisma/config';

const envResult = config({ path: resolve(process.cwd(), '.env'), quiet: true });
const databaseUrl =
  process.env.DATABASE_URL?.trim() || envResult.parsed?.DATABASE_URL?.trim();

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl,
  },
});
