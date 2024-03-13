import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Ad } from "./Ad";

@Entity()
export class Tutoring {
    @PrimaryGeneratedColumn()
    id: number;

}