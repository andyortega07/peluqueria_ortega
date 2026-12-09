import { PaymentMethod } from '../../common/enums/payment-method.enum';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreatePaymentDto {
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  bookingId!: string;

  @IsString()
  @Matches(/^(?:0|[1-9]\d{0,7})(?:\.\d{1,2})?$/)
  amount!: string;

  @IsOptional()
  @IsEnum(PaymentMethod)
  method?: PaymentMethod | null;

  @IsOptional()
  @IsBoolean()
  isDeposit?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  externalReference?: string | null;
}
