import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { School } from "../../others/School";

export enum Role {
    PARENT = "parent",
    ASSOCIATION = "association",
}

@Entity() 
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 90, unique: true })
    email: string;

    @Column({ type: "varchar", length: 70 })
    password: string;

    @Column({ type: "varchar", length: 90 })
    role: Role;  
   
    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({ nullable: true })
    updated_at: Date;
}