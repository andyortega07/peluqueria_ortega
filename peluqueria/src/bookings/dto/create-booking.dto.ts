import {
  IsDateString,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  userId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  employeeId?: string | null;

  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  serviceId!: string;

  @IsDateString()
  startsAt!: string;

  @IsDateString()
  endsAt!: string;
}
