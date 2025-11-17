                                                                                                                                                  
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('employee')
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({length: 191, unique: true})
  email: string;

  @Column({ length: 15, nullable: true })
  phone: string;

  @Column({type: 'float'})
  Salary: number;
}