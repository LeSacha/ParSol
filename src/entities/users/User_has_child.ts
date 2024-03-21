import { Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, JoinTable, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne } from "typeorm";
import { Child } from "./user/parent/Child";
import { User } from "./user/User";



@Entity()
export class User_has_child {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Child, (child) => child.id)
    child: Child;

    @ManyToOne(() => User, (user) => user.id)
    user: User;
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

}
