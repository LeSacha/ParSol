import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../User";
import { School } from "../../../others/School";



@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 90})
    name: string;

    @Column({type: "varchar", length: 90})
    picture: string;

    @OneToOne(() => User)
    @JoinColumn()
    user: User;

    @OneToOne(() => School)
    school: School;
    
    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn({nullable: true})
    updated_at:Date

    @Column()
    userId: number
}
