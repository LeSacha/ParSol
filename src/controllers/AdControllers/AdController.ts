import { Ad } from "../../entities/ads/Ad";
import { Request, Response } from "express";
import { AdService } from "../../services/Ads/AdService";

export class AdController {

    private adService = new AdService();

    async createAd(req: Request, res: Response, next: Function): Promise<{ ad: Ad[], message: string }> {

        const ad: Ad[] = await this.adService.create(req.body);

        return { ad, message: "nouveau annonce ajoutée" };
    }


    async getAllAds(req: Request, res: Response, next: Function): Promise<{ ad: Ad[], message: string }> {

        const ad: Ad[] = await this.adService.getAllAds(req.body);

        return { ad, message: "Les annonces sont récupérées" };
    }


    async findAdById(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Ad> }, date: Date, message: string }> {
        try {
            const ad = await this.adService.findAdById(+req.params.id);
            if (!ad || ad === undefined) {
                throw new Error("Pas d'annonce à cet id");
            }
            return { data: { ad }, date: new Date(), message: "l'annonce' a été trouvée" }
        } catch (err) {
            res.send(err.message);
        }
    }

    async adDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.adService.findAdById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.adService.delete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async adUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Ad> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.adService.update(id, req.body);
            const ad = await this.adService.findAdById(id); // Récupérer le chien mis à jour
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}