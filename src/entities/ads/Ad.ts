export enum adType {
    ad = "ad",
    carpooling = "carpooling",
    outing = "outing",
    tutoring = "tutoring",
    lostItem = "lostItem",
    findItem = "findItem",
    donatation = "donatation",
    miscellaneous = "miscellaneous"
}

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Carpooling } from "./Carpooling";
import { Outing } from "./Outing";
import { Tutoring } from "./Tutoring";
import { Comment } from "../others/Comment";
import { User } from "../users/user/User";
// import { User } from "../users/user/parent/Parent";

@Entity()
export class Ad {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 75 })
    title: string;

    @Column({ type: "varchar", length: 75 })
    type: adType;

    @Column({ type: "boolean" })
    is_available: boolean;

    @Column({ type: "float" })
    longitude: number;

    @Column({ type: "float" })
    latitude: number;

    @Column({ type: "varchar", length: 75 })
    city: string;

    @Column({ type: "longtext" })
    description: string;

    @Column({ type: "varchar", length: 175 })
    picture: string;

    @ManyToOne(() => User, (user) => user.ad)
    user: User

    @Column()
    userId:number

    @OneToOne(() => Carpooling, (carpooling) => (carpooling.info_ad))
    info_carpooling: Carpooling;

    @OneToOne(() => Outing, (outing) => (outing.info_ad), { cascade: true })
    info_outing: Outing;

    @OneToOne(() => Tutoring, (tutoring) => (tutoring.info_ad))
    //@JoinColumn()
    info_tutoring: Tutoring

    @OneToMany(() => Comment, (comment) => comment.ad)
    comments: Comment[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date
}
