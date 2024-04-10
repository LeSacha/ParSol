import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { School } from "../../../others/School";
import { User } from "../User";


@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    name: string;



    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable : true})
    updated_at:Date

    @OneToOne(()=>School)
    @JoinColumn()
    school: School;

    @OneToOne(()=> User)
    @JoinColumn()
    user : User;
}