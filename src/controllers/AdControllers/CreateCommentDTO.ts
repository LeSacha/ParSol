import {
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class CreateCommentDTO {
  @IsNotEmpty()
  @IsString()
  @MaxLength(150, {
    message: "Comment is too long",
  })
  @MinLength(1)
  message: string;
}
