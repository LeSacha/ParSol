import { IsString, IsNumber, IsInt, IsNotEmpty, IsNumberString } from "class-validator";

export class CreateMessageDto {
    
        @IsString()
        @IsNotEmpty()
        message: string;
      
        @IsInt()
        chatId: number;

        @IsInt()
        userId: number;
    }