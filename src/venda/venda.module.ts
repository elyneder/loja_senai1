import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venda } from './venda.entity';
import { Employee } from '../employee/employee.entity';
import { VendaService } from './venda.service';
import { VendaController } from './venda.controller';
import { ItemVenda } from './itemVenda.entity';
import { Product } from 'src/products/products.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Venda, Employee, ItemVenda, Product])],
  controllers: [VendaController],
  providers: [VendaService],
})
export class VendaModule {}
