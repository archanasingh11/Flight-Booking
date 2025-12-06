import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Booking {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ nullable: true })
    userId!: string;

    @Column()
    flightId!: string;

    @Column()
    passengerName!: string;

    @Column()
    passengerEmail!: string;

    @Column()
    passportNumber!: string;

    @Column({ default: "confirmed" })
    status!: string;

    @CreateDateColumn()
    createdAt!: Date;
}
