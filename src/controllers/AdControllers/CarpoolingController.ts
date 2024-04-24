import { Carpooling } from "../../entities/ads/Carpooling";
import { Request, Response } from "express";
import { CapoolingAdService } from "../../services/Ads/CarpoolingAdService";
import { plainToClass } from "class-transformer";
import { validateOrReject } from "class-validator";
import { CreateCarpoolingDto } from "../DTO/createAdDto";
import { CarpoolingFilter } from "../../type";

export class CarpoolingController {


    private carpoolingadService = new CapoolingAdService();

    async createCarpooling(req: Request, res: Response, next: Function): Promise<{ ad: Carpooling, message: string }> {

        const createCarpoolingDTO = plainToClass(CreateCarpoolingDto, req.body);
        console.log("🚀 ~ CarpoolingController ~ createCarpooling ~ createCarpoolingDTO:", createCarpoolingDTO)

        await validateOrReject(createCarpoolingDTO).catch((errors) => {
            console.log("Promise rejected (validation failed). Errors: ", errors);
            throw new Error(JSON.stringify(errors));
        });

        const ad: Carpooling = await this.carpoolingadService.create(createCarpoolingDTO);
        res.status(201)
        return { ad, message: "nouvelle annonce ajoutée" };
    }

    async getAllCarpoolings(req: Request, res: Response, next: Function){

        const filter : CarpoolingFilter= req.query; 

        const ad: Carpooling[] = await this.carpoolingadService.getAllCarpooling(filter);

        return { data:ad, message: "Les annonces sont récupérées" };
    }


    async findCarpoolingById(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Carpooling> }, date: Date, message: string }> {
        try {
            const ad = await this.carpoolingadService.findCarpoolingById(+req.params.id);
            if (!ad || ad === undefined) {
                throw new Error("Pas d'annonce à cet id");
            }
            return { data: { ad }, date: new Date(), message: "l'annonce' a été trouvée" }
        } catch (err) {
            res.send(err.message);
        }
    }

    async carpoolingDelete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

        let ad = await this.carpoolingadService.findCarpoolingById(+req.params.id)

        if (!ad && ad === undefined) {
            return { message: "pas d'annonce avec l'id " + req.params.id }
        }

        await this.carpoolingadService.delete(+req.params.id);

        return { message: "l'annonce a été supprimée" }
    }

    async carpoolingUpdate(req: Request, res: Response, next: Function): Promise<{ data: { ad: Partial<Carpooling> }, message: string }> {
        try {
            const id = +req.params.id; // ID => nombre
            await this.carpoolingadService.update(id, req.body);
            const ad = await this.carpoolingadService.findCarpoolingById(id);
            return { data: { ad }, message: "l'annonce a été modifiée" };
        } catch (err) {
            res.send(err.message);
        }
    }
}