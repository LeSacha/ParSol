import { validate, validateOrReject } from "class-validator";
import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Comment } from "../../entities/others/Comment";
import { CreateCommentDTO } from "../../controllers/AdControllers/CreateCommentDTO";

export class CommentService {
  private CommentRepository = AppDataSource.getRepository(Comment);
  private AdRepository = AppDataSource.getRepository(Ad);
  // private commentDto = AppDataSource.getRepository(CommentDTO);

  async create(body: any, adId: number): Promise<Comment> {
    try {
      console.log(body);
      const comment = this.CommentRepository.create(body) as unknown as Comment;
      const ad = await this.AdRepository.findOneOrFail({
        where: {
          id: adId,
        },
      });
      comment.ad = ad;
      console.log(ad);
      console.log("ceci est le comment", comment);
      return await this.CommentRepository.save(comment);
    } catch (error) {
      const message = error.message ? error.message : error;
      throw new Error(message);
    }

    // await this.CommentRepository.save(comment);
    // return comment;
  }

  async findById(adId: number): Promise<Comment> {
    try {
      return await this.CommentRepository.findOneOrFail({
        where: {
          id: adId,
        },
        relations: {
          ad: true,
        },
      });
    } catch (error) {
      const message = error.message ? error.message : error;
      throw new Error(message);
    }
  }
}
