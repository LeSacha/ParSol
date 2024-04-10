import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { School } from "./School";
import { Child } from "../users/user/parent/Child";



@Entity()
export class Grade{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToOne(()=>School, (school) => school.id)
    school:School;

    @OneToMany(()=>Child, (child) => child.id)
    child:Child;

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable : true})
    updated_at:Date

}