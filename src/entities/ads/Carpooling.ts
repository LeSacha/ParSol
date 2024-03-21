import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Ad } from "./Ad";

@Entity()
export class Carpooling {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Ad)
    @JoinColumn()
    info_ad: Ad;

    @Column({ type: "datetime" })
    departure_time: number;

    @Column({ type: "datetime" })
    arrival_time: number;

    @Column({ type: "integer" })
    space_available: number;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date
}

