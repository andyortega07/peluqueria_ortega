/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */
/** Converts API camelCase DTO fields to Prisma snake_case fields and DB scalar types. */
export function toPrismaData(input: object): any {
  const result: any = {};

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue;

    const field = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    if (value === null) {
      result[field] = null;
    } else if (field === 'id' || field.endsWith('_id')) {
      result[field] = BigInt(value as string | number);
    } else if (
      [
        'starts_at',
        'ends_at',
        'cancelled_at',
        'paid_at',
        'occurred_at',
      ].includes(field)
    ) {
      result[field] = new Date(value as string | number);
    } else if (['valid_from', 'valid_until'].includes(field)) {
      result[field] = new Date(`${String(value).slice(0, 10)}T00:00:00.000Z`);
    } else if (['start_time', 'end_time'].includes(field)) {
      result[field] = new Date(`1970-01-01T${String(value)}Z`);
    } else {
      result[field] = value;
    }
  }

  return result;
}
