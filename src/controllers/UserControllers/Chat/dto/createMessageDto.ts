import { IsString, IsNumber, IsInt, IsNotEmpty } from "class-validator";

export class CreateMessageDto {
    
        @IsString()
        @IsNotEmpty()
        message: string;
      
        @IsNumber()
        @IsInt()
        chat: number;

        @IsNumber()
        @IsInt()
        user: number;
    }