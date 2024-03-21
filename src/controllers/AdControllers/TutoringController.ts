import { Tutoring } from "../../entities/ads/Tutoring";
import { Request, Response } from "express";
import { TutoringAdService } from "../../services/Ads/TutoringService";

export class TutoringController {

    private tutoringadService = new TutoringAdService();

    async createTutoring(req: Request, res: Response, next: Function): Promise<{ ad: Tutoring[], message: string }> {

        const ad: Tutoring[] = await this.tutoringadService.create(req.body);

        return { ad, message: "nouveau annonce ajoutée" };
    }

    async getAllTutorings(req: Request, res: Response, next: Function): Promise<{ ad: Tutoring[], message: string }> {

        const ad: Tutoring[] = await this.tutoringadService.getAllTutorings(req.body);

        return { ad, message: "Les annonces sont récupérées" };
    }


    async findTutoringById(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Tutoring> }, date: Date, message: string }> {
        try {
            const ad = await this.tutoringadService.findTutoringById(+req.params.id);
            if (!ad || ad === undefined) {
                throw new Error("Pas d'annonce à cet id");
            }
            return { data: { ad }, date: new Date(), message: "l'annonce' a été trouvée" }
        } catch (err) {
            res.send(err.message);
        }
    }

    async TutoringDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.tutoringadService.findTutoringById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.tutoringadService.delete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async TutoringUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Tutoring> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.tutoringadService.update(id, req.body);
            const ad = await this.tutoringadService.findTutoringById(id); // Récupérer le chien mis à jour
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}