import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Comment } from "../../others/Comment";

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

    @OneToMany(()=> Comment, (comment)=> comment.user)
    comments: Comment[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}