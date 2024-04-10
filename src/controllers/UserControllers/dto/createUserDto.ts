import {IsEmail, IsString, IsEnum, MinLength, IsNotEmpty, MaxLength} from "class-validator"
import { Role } from "../../../entities/users/user/User"

export class CreateUserDto {
    @IsEmail()
    email: string

    @IsString()
    @IsNotEmpty()
    @MinLength(8, {message: "Le mot de passe doit avoir au moins 8 caractères"})
    password: string

    @IsEnum(["association", "parent"])
    role: Role

}
export class CreateAssoDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3, {message: "Le nom doit avoir au moins 3 caractères"})
    @MaxLength(75, {message: 'Title is too long'})
    name: string

    @IsString()
    picture: string  
}
   
