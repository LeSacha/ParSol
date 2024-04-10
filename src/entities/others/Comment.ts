import { BeforeInsert, Column, CreateDateColumn, Entity, ManyToMany, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../users/user/User";
import { Ad } from "../ads/Ad";
import { IsDate, IsNotEmpty } from "class-validator";

@Entity()
export class Comment{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type:"varchar"})
    // @IsNotEmpty()
    message: string;

    @Column({type: "date"})
    // @IsDate()
    date: Date;

    @ManyToOne(()=> User, (user) => user.comments)
    user:User

    @ManyToOne(()=> Ad, (ad) => ad.comments, { onDelete: "CASCADE" })
    ad:Ad

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date;

    @BeforeInsert()
    updateDateBeforeInsert() {
        this.date = new Date(); // Mettre la date du jour
    }
}