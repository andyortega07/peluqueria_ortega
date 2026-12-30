import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateEmployeeServiceDto } from './dto/create-employee-service.dto';
import { UpdateEmployeeServiceDto } from './dto/update-employee-service.dto';
import { EmployeeServiceService } from './employee-services.service';
import { ParseIntPipe } from '@nestjs/common';

@Controller('employee-services')
export class EmployeeServiceController {
  constructor(
    private readonly employeeServiceService: EmployeeServiceService,
  ) {}

  @Get()
  findAll() {
    return this.employeeServiceService.findAll();
  }

  @Get('employee/:employeeId')
  findServicesForEmployee(
    @Param('employeeId', ParseIntPipe) employeeId: number,
  ) {
    return this.employeeServiceService.findServicesForEmployee(employeeId);
  }

  @Get(':employeeId/:serviceId')
  findOne(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Param('serviceId', ParseIntPipe) serviceId: number,
  ) {
    return this.employeeServiceService.findOne([employeeId, serviceId]);
  }

  @Post()
  create(@Body() dto: CreateEmployeeServiceDto) {
    return this.employeeServiceService.create(dto);
  }

  @Patch(':employeeId/:serviceId')
  update(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Param('serviceId', ParseIntPipe) serviceId: number,
    @Body() dto: UpdateEmployeeServiceDto,
  ) {
    return this.employeeServiceService.update([employeeId, serviceId], dto);
  }

  @Delete(':employeeId/:serviceId')
  remove(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Param('serviceId', ParseIntPipe) serviceId: number,
  ) {
    return this.employeeServiceService.remove([employeeId, serviceId]);
  }
}
