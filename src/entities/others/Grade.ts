import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany, ManyToOne } from "typeorm";
import { School } from "./School";
import { Child } from "../users/user/parent/Child";

export enum Schoolgrade {
    cp = "CP",
    ce1 = "CE1",
    ce2 = "CE2",
    cm1 = "CM1",
    cm2 = "CM2",
    six = "6eme",
    five = "5eme",
    four = "4eme",
    three = "3eme",
}

@Entity()
export class Grade {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "enum", enum: Schoolgrade})
    grade: Schoolgrade;

    @ManyToOne(() => School, (school) => school.grade)
    school: School;

    @OneToMany(() => Child, (child) => child.grade)
    childs: Child[]
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

}
