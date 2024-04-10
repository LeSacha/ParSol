import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Chat } from "./Chat";
import { User } from "../user/User";

@Entity()
export class Message {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type:"longtext"})
    message: string;

    @ManyToOne(() => Chat, (chat) => chat.messages)
    chat: Chat

    @Column()
    chatId:number;

    @ManyToOne(() => User, (user) => user.messages)
    user: User

    @Column()
    userId:number;

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date
}

