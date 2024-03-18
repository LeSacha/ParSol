import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Message } from "../chat/Message";

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number;
    
    @OneToMany(() => Message, (message) => message.chat)
    messages: Message[]    
}