import { Ad } from "../../entities/ads/Ad";
import { AdService } from "../../services/Ads/AdService";
import { Request, Response } from "express";

export class AdController {
  private AdRepository = new AdService();

  async create(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ ad: Ad[]; message: string }> {
    try {
      const ad: Ad[] = await this.AdRepository.create(req.body);
      return {
        ad,
        message: "L'annonce a été créé",
      };
    } catch (error) {
      res.send(error.message);
    }
  }

  async findById(req: Request, res: Response, next: Function): Promise<{data:{ad:Ad[]}, date:Date, message: string}>{
    try {
        const ad = await this.AdRepository.findById(+req.params.adId);
        if (!ad || ad === undefined) {
          throw new Error("Pas de commentaire à cette id");
        }
        return {data:{ad}, date:new Date(), message: "voici le commentaire"};
      } catch (err) {
        res.send(err.message);
      }
    }

  async deleteAdComment (req: Request, res: Response, next: Function): Promise<{message:string}>{
    try {
      await this.AdRepository.deleteById(+req.params.id);
      return {message: "l'annonce a bien été supprimé avec le commentaire"}
    } catch (error) {
      res.send(error.message);
    }
  }
}
