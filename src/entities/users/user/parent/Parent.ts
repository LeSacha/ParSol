import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 75, default: "toto" })
    nickname: string;

    @Column({ type: "varchar", length: 75 })
    firstname: string;

    @Column({ type: "varchar", length: 75 })
    lastname: string;

    @Column({ type: "varchar", length: 75, unique: true })
    email: string;

    @Column({ type: "varchar", length: 75 })
    password: string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date
}
