import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity'; // Importa a Entidade Employee

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>, // Repositório de Employee
  ) {}

  // Busca todos os funcionários
  async findAll(): Promise<Employee[]> {
    return this.employeeRepository.find();
  }

  // Cria um novo funcionário
  async create(data: Partial<Employee>): Promise<Employee> {
    const newEmployee = this.employeeRepository.create(data);
    return this.employeeRepository.save(newEmployee);
  }

  // Atualiza um funcionário existente pelo ID
  async update(id: number, data: Partial<Employee>): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ id });
    
    if (!employee) {
      // Usa uma exceção com o termo "Funcionário"
      throw new NotFoundException(`Funcionário com ID ${id} não encontrado`);
    }
    
    Object.assign(employee, data);
    return this.employeeRepository.save(employee);
  }

  // Remove um funcionário pelo ID
  async delete(id: number): Promise<void> {
    const result = await this.employeeRepository.delete(id);
    
    if (result.affected === 0) {
      // Usa uma exceção com o termo "Funcionário"
      throw new NotFoundException(`Funcionário com ID ${id} não encontrado`);
    }
  }
}