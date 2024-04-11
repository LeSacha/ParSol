import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Chat } from "./Chat";
import { User } from "../user/User";


@Entity()
export class UserHasChat {

    @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => User, (user) => user.chats)
    user: User;

    @Column()
    userId:number

    @ManyToOne(() => Chat, (chat) => chat.users)
    chat: Chat;

    @Column()
    chatId:number

    @CreateDateColumn()
    created_at:Date;

}