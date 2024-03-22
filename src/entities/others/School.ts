import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, OneToMany, ManyToOne } from "typeorm";
import { User } from "../users/user/User";
import { Grade } from "./Grade";
import { Association } from "../users/user/asso/Association";


@Entity()
export class School {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    name: string;

    @Column({type: "integer"})
    zip_code: number;

    @Column({type: "varchar", length: 90})
    city: string;

    @Column({type: "varchar", length: 90})
    code: string;

    @OneToOne(() => Association , { cascade: true,})
    @JoinColumn()
    asso: Association;

    // @OneToMany(() => Grade, (grade) => grade.school)
    // grade: Grade

    @OneToMany(() => Grade, (grade) => grade.school, {
        cascade: true,
    })
    @JoinTable()
    grade: Grade
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

}
