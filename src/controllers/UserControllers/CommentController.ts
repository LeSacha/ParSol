import { Request, Response } from "express";
import { Comment } from "../../entities/others/Comment";
import { CommentService } from "../../services/Users/CommentService";
import { AdService } from "../../services/Ads/AdService";

export class CommentController {
  private commentService = new CommentService();
  private adService = new AdService()

  async create(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ comment: Comment; message: string}> {
    try {
      const adId = +req.params.adId;
      const comment = await this.commentService.create(req.body, adId);
      console.log(adId);
      
      return {
        comment,
        message: "Le commentaire a bien été ajouté",
      };
      
    } catch (error) {
      res.send(error.message);
    }
  }

  async findById(req: Request, res: Response, next: Function): Promise<{data:{comment:Comment}, date:Date, message: string}>{
    try {
        const comment = await this.commentService.findById(+req.params.adId);
        if (!comment || comment === undefined) {
          throw new Error("Pas de commentaire à cette id");
        }
        return {data:{comment}, date:new Date(), message: "voici le commentaire"};
      } catch (err) {
        res.send(err.message);
      }
    }

}
