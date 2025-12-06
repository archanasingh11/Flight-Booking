import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Flight {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    airline!: string;

    @Column()
    flightNumber!: string;

    @Column()
    departureTime!: string;

    @Column()
    arrivalTime!: string;

    @Column()
    duration!: string;

    @Column("decimal")
    price!: number;

    @Column()
    from!: string;

    @Column()
    to!: string;

    @Column({ type: "date" })
    date!: string;
}
