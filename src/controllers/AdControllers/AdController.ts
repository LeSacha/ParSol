import { Ad } from "../../entities/ads/Ad";
import { Request, Response } from "express";
import { AdService } from "../../services/Ads/AdService";
import { plainToClass } from "class-transformer";
import { CreateAdDto } from "../DTO/createAdDto";
import { validateOrReject } from "class-validator";

export class AdController {

    private adService = new AdService();


    async createAd(req: Request, res: Response, next: Function): Promise<{ ad: Ad, message: string }> {

        const createAdDTO = plainToClass(CreateAdDto, req.body);

        await validateOrReject(createAdDTO).catch((errors) => {
            console.log("Promise rejected (validation failed). Errors: ", errors);
            throw new Error(JSON.stringify(errors));
        });

        const ad: Ad = await this.adService.create(createAdDTO);

        return { ad, message: "nouveau annonce ajoutée" };
    }




    async getAllAds(req: Request, res: Response, next: Function): Promise<{ ad: Ad[]; message: string }> {
        try {

            const { title, created_at, type } = req.query;
            console.log("🚀 ~ AdController ~ getAllAds ~ req.query:", req.query);
            console.log("🚀 ~ AdController ~ getAllAds ~ { title, created_at, type }:", { title, created_at, type });

            const ads: Ad[] = await this.adService.getAllAds(req.query);

            return { ad: ads, message: "Les annonces sont récupérées" };
        } catch (error) {

            console.log(error);
            res.send(error.message);
        }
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

        await this.adService.adDelete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async outingAdDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.adService.findAdById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.adService.outingAdDelete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async carpoolingAdDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.adService.findAdById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.adService.carpoolingAdDelete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async tutoringAdDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.adService.findAdById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.adService.tutoringAdDelete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }


    async adUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Ad> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.adService.update(id, req.body);
            const ad = await this.adService.findAdById(id);
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}
