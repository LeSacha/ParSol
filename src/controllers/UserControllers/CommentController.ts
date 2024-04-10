import { Request, Response } from "express";
import { Comment } from "../../entities/others/Comment";
import { CommentService } from "../../services/Users/CommentService";
import { AdService } from "../../services/Ads/AdService";
import { validate, validateOrReject } from "class-validator";
import { CreateCommentDTO } from "../AdControllers/CreateCommentDTO";
import { plainToClass } from "class-transformer"

export class CommentController {
  private commentService = new CommentService();
 
  async create(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{data:{comment: Comment},date:Date ,message: string }> {
    try {  
      const createCommentDto = plainToClass(CreateCommentDTO, req.body)
      // Vérification du body
      await validateOrReject(createCommentDto).catch((errors) => {
        console.log("Promise rejected (validation failed). Errors: ", errors);
        throw new Error(JSON.stringify(errors));
      });
      const adId = +req.params.adId;
      const comment = await this.commentService.create(createCommentDto, adId);
      console.log(adId);
      return {
        data: {comment},
        message: "Le commentaire a bien été ajouté",
        date: new Date()
      };
    } catch (error) {
      res.send(error.message);
    }
  }

  async findById(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ data: { comment: Comment }; date: Date; message: string }> {
    try {
      const comment = await this.commentService.findById(+req.params.adId);
      if (!comment || comment === undefined) {
        throw new Error("Pas de commentaire à cette id");
      }
      return {
        data: { comment },
        date: new Date(),
        message: "voici le commentaire",
      };
    } catch (err) {
      res.send(err.message);
    }
  }
}


