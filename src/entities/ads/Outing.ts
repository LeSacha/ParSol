import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Ad } from "./Ad";
import { CreateAdDto } from "../../controllers/DTO/createAdDto";
import { IsNumber } from "class-validator";

export enum outingLevel {
    primaire = "primaire",
    college = "collège"
}

export enum priceOuting{
    gratuit = "gratuit",
    payant = "payant"
}

@Entity()
export class Outing extends CreateAdDto {

    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Ad)
    @JoinColumn()
    info_ad: Ad;

    @Column({ type: "varchar" })
    price: priceOuting;

    @Column({ type: "datetime" })
    start: Date;

    @Column({ type: "datetime" })
    end: Date;

    @Column({ type: "varchar" })
    schoolLevel: outingLevel;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @IsNumber()
    userId: number;

}