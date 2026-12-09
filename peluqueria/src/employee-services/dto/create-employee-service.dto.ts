import { IsString, Matches, MaxLength } from 'class-validator';

export class CreateEmployeeServiceDto {
  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  employeeId!: string;

  @IsString()
  @MaxLength(19)
  @Matches(/^[1-9]\d*$/)
  serviceId!: string;
}
