import { Employee } from 'src/employee/employee.entity';
import { Product } from './src/products/products.entity';
import { DataSource } from 'typeorm';
import { Venda } from 'src/venda/venda.entity';
import { ItemVenda } from 'src/venda/itemVenda.entity';
import { Customer } from 'src/customers/customers.entity';

export default new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'curso',
  entities: [Product,Customer, Employee, Venda, ItemVenda],
  migrations: ['dist/migrations/*.js'],
});
