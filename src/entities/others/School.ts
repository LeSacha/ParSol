import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../users/user/User";
import { Grade } from "./Grade";

@Entity()
export class School{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name:string;

    @Column()
    code:string;

    @Column()
    city:string;

    @Column()
    zipcode:string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({nullable : true})
    updated_at: Date ;

    @OneToMany(()=> Grade, (grade)=>grade.id)
    grade:Grade[];
}