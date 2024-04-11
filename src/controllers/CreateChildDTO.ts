import { IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateChildDTO {


    @IsNotEmpty()
    @IsString()
        firstname : string;

    @IsNotEmpty()
    @IsString()
        lastname : string;

    @IsNotEmpty()
    @IsDate()
        dateofbirth : Date;    

}