import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Ad } from "./Ad";

export enum tutoringLevel {
    cp = "cp",
    ce1 = "ce1",
    ce2 = "ce2",
    cm1 = "cm1",
    cm2 = "cm2",
}

@Entity()
export class Tutoring {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Ad)
    @JoinColumn()
    info_ad: Ad;

    @Column({ type: "varchar", length: 75 })
    school_level: tutoringLevel;

    @Column({ type: "varchar", length: 75 })
    subject: string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

}