import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerModule } from './customers/customers.module';
import { Customer } from './customers/customers.entity';
import { EmployeeModule } from './employee/employee.module';
import { VendaModule } from './venda/venda.module';
import { Product } from './products/products.entity';
import { Employee } from './employee/employee.entity';
import { Venda } from './venda/venda.entity';
import { ItemVenda } from './venda/itemVenda.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'curso',
      entities: [Product,Customer, Employee, Venda, ItemVenda], 
      synchronize: true, // pode usar TRUE no dev
    }),
    CustomerModule,
    EmployeeModule,
    VendaModule,
  ],
})

export class AppModule {}
