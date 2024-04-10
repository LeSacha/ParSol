import { CreateDateColumn, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

import { Child } from "./parent/Child";

import { Parent } from "./parent/Parent";


@Entity()
export class Parenthaschild {

    @PrimaryGeneratedColumn()
    id:number
    
    @ManyToOne(()=> Parent,(parent)=> parent.id, { onDelete : "CASCADE"})
    @JoinColumn()
    parent: Parent; 

    @ManyToOne(()=>Child,(child)=> child.id)
    @JoinColumn()
    child:Child;

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable : true})
    updated_at:Date
}