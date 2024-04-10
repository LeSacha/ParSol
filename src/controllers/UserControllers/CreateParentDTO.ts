import { IsInt, IsNotEmpty, IsString } from "class-validator";



export class CreateParentDTO {
    @IsNotEmpty()
    @IsString()
        firstname: string;

    @IsNotEmpty()
    @IsString()
        lastname: string;
    
    @IsNotEmpty()
    @IsInt()
        userId : number;
}