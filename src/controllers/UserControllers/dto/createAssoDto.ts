import {IsString, MinLength, IsNotEmpty, MaxLength, IsNumber, IsInt} from "class-validator"

export class CreateAssoDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3, {message: "Le nom doit avoir au moins 3 caractères"})
    @MaxLength(75, {message: 'Title is too long'})
    name: string

    @IsString()
    picture: string  

    @IsNumber()
    @IsInt()
    userId: number
}