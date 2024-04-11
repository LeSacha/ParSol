import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne, OneToMany } from "typeorm";
import { User } from "../User";
import { Grade } from "../../../others/Grade";
import { Parent } from "./Parent";
import { Parenthaschild } from "../Parenthaschild";



@Entity()
export class Child {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    firstname:string;

    @Column({type: "varchar", length: 90})
    lastname:string;

    @Column({type: "date"})
    dateofbirth :Date;

    @ManyToOne(()=>Grade, (grade)=>grade.id)
    grade:Grade; 

    @OneToMany(()=>Parenthaschild,(parenthaschild)=> parenthaschild.child)
    parenthaschild:Parenthaschild

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

}
