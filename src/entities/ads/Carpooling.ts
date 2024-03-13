import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Ad } from "./Ad";

@Entity()
export class Carpooling {
    @PrimaryGeneratedColumn()
    id: number;
}
