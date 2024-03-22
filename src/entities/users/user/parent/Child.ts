import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne } from "typeorm";
import { User } from "../User";
// import { Grade } from "../../../others/Grade";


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

    @ManyToMany(() => User)
    @JoinTable()
    user: User;

    // @ManyToOne(() => Grade, (grade) => grade.childs)
    // grade: Grade;
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date

}
