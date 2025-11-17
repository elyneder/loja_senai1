// @ -> é um decorator
// Eles são uma 
// função (ou método) que modificam 
// o comportamento de outra função passada, 
// retornando uma nova função.


import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { UpsertDTO } from "./dto/upsert-employee.dto"
import { Employee } from './employee.entity';

@Controller('employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  // GET /employees
  @Get()
  findAll(): Promise<Employee[]> {
    return this.employeeService.findAll();
  }

  // POST /employees
  @Post()
  create(@Body() data: Partial<Employee>): Promise<Employee> {
    return this.employeeService.create(data);
  }

  // PUT /employees/:id
  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Employee>): Promise<Employee> {
    return this.employeeService.update(id, data);
  }

  // DELETE /employees/:id
  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.employeeService.delete(id);
  }
}