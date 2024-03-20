import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Parent } from "./parent/Parent";
import { Association } from "./asso/Association";
import { School } from "../../others/School";
import { Ad } from "../../ads/Ad";

export enum Role {
    PARENT = "parent",
    ASSOCIATION = "association",
}

@Entity() 
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 90 })
    email: string;

    @Column({ type: "varchar" })
    password: string;

    @Column({ type: "varchar", length: 90 })
    role: Role;  

    @OneToOne(() => Parent)
    @JoinColumn()
    parent_info: Parent;

    @OneToOne(() => Association)
    @JoinColumn()
    association_info: Association;

    @OneToMany(() => School, (school) => school.id)
    schools: School[];
   
    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}