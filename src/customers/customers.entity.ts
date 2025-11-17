                                                                                                                                                  
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({length: 191, unique: true})
  email: string;

  @Column({ length: 15, nullable: true })
  phone: string;

  @Column({ type: 'date', nullable: true })
  birthDate: Date;

}