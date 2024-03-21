import { Outing } from "../../entities/ads/Outing";
import { Request, Response } from "express";
import { OutingAdService } from "../../services/Ads/OutingAdService";


export class OutingController {

    private outingadService = new OutingAdService();

    async createOuting(req: Request, res: Response, next: Function): Promise<{ ad: Outing[], message: string }> {

        const ad: Outing[] = await this.outingadService.create(req.body);

        return { ad, message: "nouveau annonce ajoutée" };
    }

    async getAllOutings(req: Request, res: Response, next: Function): Promise<{ ad: Outing[], message: string }> {

        const ad: Outing[] = await this.outingadService.getAllOutings(req.body);

        return { ad, message: "Les annonces sont récupérées" };
    }


    async findOutingById(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Outing> }, date: Date, message: string }> {
        try {
            const ad = await this.outingadService.findOutingById(+req.params.id);
            if (!ad || ad === undefined) {
                throw new Error("Pas d'annonce à cet id");
            }
            return { data: { ad }, date: new Date(), message: "l'annonce' a été trouvée" }
        } catch (err) {
            res.send(err.message);
        }
    }

    async OutingDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.outingadService.findOutingById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.outingadService.delete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async OutingUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Outing> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.outingadService.update(id, req.body);
            const ad = await this.outingadService.findOutingById(id); // Récupérer le chien mis à jour
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}