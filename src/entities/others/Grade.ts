import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany, ManyToOne } from "typeorm";
import { School } from "./School";
import { Child } from "../users/user/parent/Child";


@Entity()
export class Grade {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    name: string;

    @ManyToOne(() => School, (school) => school.grade)
    school: School;

    @OneToMany(() => Child, (child) => child.grade)
    childs: Child[]
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

}
