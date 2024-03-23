import { School } from "../../entities/others/School";
import { SchoolService } from "../../services/Others/SchoolService";
import { Request, Response } from "express"

export class SchoolController {
    private schoolService = new SchoolService();

    async create(req: Request, res: Response, next: Function): Promise<{ school: School, message: string }> {
        try {
            const school: School = await this.schoolService.create(req.body)
            return { school, message: "Etablissement créé" };
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async getAll(req: Request, res: Response, next: Function): Promise<{ schools: School[], message: string }> {
        try {
            const schools = await this.schoolService.getAll()
            return { schools, message: "Liste des etablissements" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{ school: School, message: string}> {
        try {
           const school = await this.schoolService.getById(+req.params.id);
           if (!school || school == undefined) {
            throw new Error("Pas d'établissement à cet id");
        }
           return { school, message: "Voici l'etablissement" }; 
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{ message: string }> {
        try {
            await this.schoolService.delete(+req.params.id);
            return {message: "Votre étalissement a bien été supprimé "};
        } catch (error) {
           throw new Error(error.message) 
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ school: School, message: string}> {
        try {
           const school = await this.schoolService.update(+req.params.id, req.body)
           if (!school || school == undefined) {
            throw new Error("Pas d'établissement à cet id");
           } 
           return { school, message: "Votre établissement a bien été modifié" };
        } catch (error) {
            throw new Error(error.message)
        }
    }
}