import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { School } from "../../others/School";
import { Association } from "./asso/Association";
import { Parent } from "./parent/Parent";
import { Message } from "../chat/Message";
import { UserHasChat } from "../chat/UserHasChat";
import { Comment } from "../../others/Comment";
import { Ad } from "../../ads/Ad";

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

    @OneToOne(() => Association, (asso) => asso.user)
    info_asso: Association; 
    
    @OneToMany(() => Ad, (ad) => ad.user, {
        cascade: true,
    })
    ads: Ad[];

    @OneToOne(() => Parent, {onDelete: 'CASCADE',})
    info_parent: Parent; 

    @OneToMany(() => Message, (message) => message.chat)
    messages: Message[]  

    @OneToMany(() => UserHasChat, (userhaschat) => userhaschat.user)
    chats: UserHasChat[]  

    @OneToMany(()=> Comment, (comment)=> comment.user)
    comments: Comment[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({ nullable: true })
    updated_at: Date;
}
