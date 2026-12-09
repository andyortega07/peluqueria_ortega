import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateEmployeeServiceDto } from '../dto/create-employee-service.dto';
import { EmployeeServiceService } from './employee-services.service';
import { ParseBigIntPipe } from '../../common/parse-bigint.pipe';

@Controller('employee-services')
export class EmployeeServiceController {
  constructor(private readonly employeeServiceService: EmployeeServiceService) {}

  @Get()
  findAll() {
    return this.employeeServiceService.findAll();
  }

  @Get(':employeeId/:serviceId')
  findOne(
    @Param('employeeId', ParseBigIntPipe) employeeId: string,
    @Param('serviceId', ParseBigIntPipe) serviceId: string,
  ) {
    return this.employeeServiceService.findOne([employeeId, serviceId]);
  }

  @Post()
  create(@Body() dto: CreateEmployeeServiceDto) {
    return this.employeeServiceService.create(dto);
  }

  @Delete(':employeeId/:serviceId')
  remove(
    @Param('employeeId', ParseBigIntPipe) employeeId: string,
    @Param('serviceId', ParseBigIntPipe) serviceId: string,
  ) {
    return this.employeeServiceService.remove([employeeId, serviceId]);
  }
}
