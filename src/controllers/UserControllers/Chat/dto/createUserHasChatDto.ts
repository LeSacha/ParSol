import { IsNumber } from "class-validator";

export class UserHasChatDto {
    @IsNumber()
    chatId: number;
    @IsNumber()
    userId: number;
}
