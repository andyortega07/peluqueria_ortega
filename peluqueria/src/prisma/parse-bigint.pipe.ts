import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const MAX_BIGINT = 9223372036854775807n;

@Injectable()
export class ParseBigIntPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!/^[1-9]\d{0,18}$/.test(value) || BigInt(value) > MAX_BIGINT) {
      throw new BadRequestException(
        'El identificador debe ser un entero positivo válido',
      );
    }
    return value;
  }
}
