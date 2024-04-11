import { School } from "../../entities/others/School";
import { SchoolService } from "../../services/Others/SchoolService";
import { Request, Response } from "express"
import { AssociationService } from "../../services/Users/Asso/AssoService";

export class SchoolController {
    private schoolService = new SchoolService();
    private assoService = new AssociationService()

    async create(req: Request, res: Response, next: Function): Promise<{ data: {school: School}, date: Date, message: string }> {
        try {
            await this.assoService.getById(req.body.assoId);
            // console.log(asso);
            const school = await this.schoolService.create(req.body)
            return { data: {school}, date: new Date(), message: "Etablissement créé" };
        } catch (error) {
            throw new Error(error.message);
        }
    }

    async getAll(req: Request, res: Response, next: Function): Promise<{ data: {school: School[]}, date: Date, message: string }> {
        try {
            const schools = await this.schoolService.getAll()
            return { data: {school: schools}, date: new Date(), message: "Liste des etablissements" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{ data: {school: School}, date: Date, message: string } > {
        try {
           const school = await this.schoolService.getById(+req.params.id);
           if (!school || school == undefined) {
            throw new Error("Pas d'établissement à cet id");
        }
           return { data: {school}, date: new Date(), message: "Voici l'etablissement" }; 
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{ date: Date, message: string }> {
        try {
            await this.schoolService.delete(+req.params.id);
            return { date: new Date(),message: "Votre étalissement a bien été supprimé "};
        } catch (error) {
           throw new Error(error.message) 
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ data: {school: School}, date: Date, message: string }> {
        try {
           const school = await this.schoolService.update(+req.params.id, req.body)
           if (!school || school == undefined) {
            throw new Error("Pas d'établissement à cet id");
           } 
           return { data: {school}, date: new Date(), message: "Votre établissement a bien été modifié" };
        } catch (error) {
            throw new Error(error.message)
        }
    }
}