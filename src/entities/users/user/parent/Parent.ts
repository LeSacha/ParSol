import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Parent {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    firstname: string;

    @Column({type: "varchar", length: 90})
    lastname: string;

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date
}

