import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../User";

@Entity()
export class Parent {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    firstname: string;

    @Column({type: "varchar", length: 90})
    lastname: string;

    @Column({type: "varchar", length: 90})
    picture: string;

    @OneToOne(() => User)
    @JoinColumn()
    user: User;

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({ nullable: true })
    updated_at:Date
}

