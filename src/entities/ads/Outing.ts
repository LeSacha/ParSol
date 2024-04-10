import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Ad } from "./Ad";

@Entity()
export class Outing {

    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Ad)
    @JoinColumn()
    info_ad: Ad;

    @Column({ type: "float" })
    price: string;

    @Column({ type: "datetime" })
    start: Date;

    @Column({ type: "datetime" })
    end: Date;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date

}