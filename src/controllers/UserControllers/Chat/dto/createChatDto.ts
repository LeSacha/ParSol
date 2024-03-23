import { Length, Contains, IsInt, Min, Max, IsEmail, IsFQDN, IsDate, IsString, isArray, IsNumber } from "class-validator";

export class CreateChatDto {
    
        @IsString()
        name: string
      
        @IsNumber({},{each: true})
        users: number[] 
    }