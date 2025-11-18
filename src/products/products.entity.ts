import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class Produto{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column('decimal', {precision: 10, scale: 2})
    price: number;

}