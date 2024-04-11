import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../User";

import { Parenthaschild } from "../Parenthaschild";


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

  /*@ManyToMany(()=>Child, (child) => child.parent)
   @JoinTable()
   child: Child[]*/

   @OneToMany(()=>Parenthaschild, (parenthaschild) => parenthaschild.parent )
   parenthaschild:Parenthaschild

    @OneToOne(() => User,(user) => user.info_parent)
    @JoinColumn()
    user : User;

    @Column()
    userId : number
}