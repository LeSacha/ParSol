import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Chat } from "./Chat";
import { User } from "../user/User";


@Entity()
export class UserHasChat {

    @PrimaryGeneratedColumn()
    id: number;
    
    @ManyToOne(() => User, (user) => user.chats)
    user: User;

    @ManyToOne(() => Chat, (chat) => chat.users)
    chat: Chat;

    @CreateDateColumn()
    created_at:Date;

}