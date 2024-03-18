import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Message } from "./Message";
import { User } from "../user/User";

@Entity()
export class Chat {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type:"longtext"})
    message: string;
    
    @ManyToMany(() => User)
    @JoinTable()
    users: User[]

    @OneToMany(() => Message, (message) => message.chat)
    messages: Message[]    

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date
}