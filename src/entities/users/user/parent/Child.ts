import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne } from "typeorm";
import { User } from "../User";
import { Grade } from "../../../others/Grade";


@Entity()
export class Child {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    firstname: string;

    @Column({type: "varchar", length: 90})
    lastname: string;

    @Column({type: "date"})
    birthdate: Date;

    @Column({type: "varchar", length: 90})
    code_school: string;

    @ManyToOne(() => Grade, (grade) => grade.childs)
    grade: Grade;
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

}
