import { Module } from '@nestjs/common';
import { EmployeeServiceController } from './employee-services.controller';
import { EmployeeServiceService } from './employee-services.service';

@Module({
  controllers: [EmployeeServiceController],
  providers: [EmployeeServiceService],
  exports: [EmployeeServiceService],
})
export class EmployeeServiceModule {}
