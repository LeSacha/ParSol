import { IsBoolean, IsDate, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator"
import { adType } from "../../entities/ads/Ad"
import { tutoringLevel } from "../../entities/ads/Tutoring"


export class CreateAdDto {

    @IsString()
    @IsNotEmpty()
    title: string

    @IsEnum(["ad", "carpooling", "outing", "tutoring", "lostItem", "findItem", "donatation", "miscellaneous"])
    @IsNotEmpty()
    type: adType

    @IsBoolean()
    @IsNotEmpty()
    is_available: boolean

    @IsNumber()
    @IsNotEmpty()
    longitude: number

    @IsNumber()
    @IsNotEmpty()
    latitude: number

    @IsString()
    @IsNotEmpty()
    @MinLength(2, { message: "Minimum 2 caractères" })
    city: string

    @IsString()
    @IsNotEmpty()
    @MaxLength(455)
    description: string

    @IsString()
    picture: string
}

export class CreateCarpoolingDto {

    @IsNumber()
    @IsNotEmpty()
    departure_time: number

    @IsNumber()
    @IsNotEmpty()
    arrival_time: number

    @IsNumber()
    @IsNotEmpty()
    space_available: number

}

export class CreateTutoringDto {

    @IsEnum(["cp", "ce1", "ce2", "cm1", "cm2"])
    @IsNotEmpty()
    school_level: tutoringLevel

    @IsString()
    @IsNotEmpty()
    subject: string

}

export class CreateOutingDto {

    @IsString()
    @IsNotEmpty()
    price: string

    @IsDate()
    @IsNotEmpty()
    start: Date

    @IsDate()
    @IsNotEmpty()
    end: Date



}



