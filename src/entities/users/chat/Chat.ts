import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Message } from "./Message";
import { User } from "../user/User";
import { UserHasChat } from "./UserHasChat";

@Entity()
export class Chat {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type:"varchar",length:75})
    name: string
  
    @OneToMany(() => UserHasChat, (userhaschat) => userhaschat.chat)
    users: UserHasChat[] 

    @OneToMany(() => Message, (message) => message.chat)
    messages: Message[]    

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable:true})
    updated_at:Date
}