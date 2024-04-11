import {IsInt, IsNotEmpty, IsNumber, IsString, MinLength} from "class-validator";

export class CreateUserDTO {
    @IsNotEmpty()
    @IsString()
        email: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    password: string;

   

}

