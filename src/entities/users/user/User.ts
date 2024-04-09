import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { School } from "../../others/School";
import { Association } from "./asso/Association";
import { Parent } from "./parent/Parent";
import { Comment } from "../../others/Comment";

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

    @Column({type: "enum", enum: Role})
    role: Role; 

    @OneToOne(() => Association)
    info_asso: Association;   

    @OneToOne(() => Parent)
    info_parent: Parent; 

    @OneToMany(()=> Comment, (comment)=> comment.user)
    comments: Comment[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({ nullable: true })
    updated_at: Date;
}
