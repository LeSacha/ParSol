import { Tutoring } from "../../entities/ads/Tutoring";
import { Request, Response } from "express";
import { TutoringAdService } from "../../services/Ads/TutoringService";
import { plainToClass } from "class-transformer";
import { CreateTutoringDto } from "../DTO/createAdDto";
import { validateOrReject } from "class-validator";

export class TutoringController {

    private tutoringadService = new TutoringAdService();

    async createTutoring(req: Request, res: Response, next: Function): Promise<{ ad: Tutoring, message: string }> {

        const createTutoringDTO = plainToClass(CreateTutoringDto, req.body);

        await validateOrReject(createTutoringDTO).catch((errors) => {
            console.log("Promise rejected (validation failed). Errors: ", errors);
            throw new Error(JSON.stringify(errors));
        });

        const ad: Tutoring = await this.tutoringadService.create(createTutoringDTO);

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

    /*async TutoringDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.tutoringadService.findTutoringById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.tutoringadService.delete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }*/

    async TutoringUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Tutoring> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.tutoringadService.update(id, req.body);
            const ad = await this.tutoringadService.findTutoringById(id);
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}