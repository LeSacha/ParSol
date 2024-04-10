import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Association } from "./asso/Association";
import { Parent } from "./parent/Parent";



export enum Role {
    PARENT = "parent",
    ASSOCIATION = "association",
}

@Entity() 
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 90, unique : true })
    email: string;

    @Column({ type: "varchar" })
    password: string;

    @Column({ type: "varchar", length: 90 })
    role: Role;

    @OneToOne(() => Association)
    info_asso: Association;

    @OneToOne(() => Parent,(info_parent) => info_parent.user)
    info_parent : Parent;
  
    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({nullable : true})
    updated_at: Date;
    

}