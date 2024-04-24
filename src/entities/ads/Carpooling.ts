import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Ad } from "./Ad";

@Entity()
export class Carpooling {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Ad)
    @JoinColumn()
    info_ad: Ad;

    @Column()
    infoAdId: number;

    @Column({ type: "datetime" })
    departure_time: Date;

    @Column({ type: "datetime" })
    arrival_time: Date;

    @Column({type:"longtext"})
    departure_place: string;

    @Column({ type: "float" })
    departure_longitude: number;

    @Column({ type: "float" })
    departure_latitude: number;

    @Column({type:"longtext"})
    arrival_place: string;

    @Column({ type: "float" })
    arrival_longitude: number;

    @Column({ type: "float" })
    arrival_latitude: number;

    @Column({ type: "integer" })
    space_available: number;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date
}

