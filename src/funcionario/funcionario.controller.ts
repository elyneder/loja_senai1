import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { FuncionarioService } from './funcionario.service';

@Controller('funcionarios')
export class FuncionarioController {
  constructor(private service: FuncionarioService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data: any) {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}
