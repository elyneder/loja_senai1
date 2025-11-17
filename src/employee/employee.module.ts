import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';
import { Employee } from './employee.entity'; // Certifique-se de que o nome do arquivo da entidade está correto

@Module({
  imports: [
    // Registra a entidade Employee neste módulo para que
    // o Nest/TypeORM possa injetar o Repositório dela.
    TypeOrmModule.forFeature([Employee]), 
  ],
  controllers: [EmployeeController],
  providers: [EmployeeService], // O EmployeeService precisa do Repositório
})
export class EmployeeModule {}