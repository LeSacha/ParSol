import { Association } from "../../../entities/users/user/asso/Association";
import { AssociationService } from "../../../services/Users/Asso/AssoService";
import { Request, Response } from "express"


export class AssociationController {
    private associationService = new AssociationService();

    async create(req: Request, res: Response, next: Function): Promise<{ asso: Association, message: string }> {
        try {
            const asso: Association = await this.associationService.create(req.body)
            return { asso, message: "Utilisateur créé" };
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async getAll(req: Request, res: Response, next: Function): Promise<{ asso: Association[], message: string}> {
        try {
            const asso = await this.associationService.getAll()
            return { asso, message: "Liste des associations" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{ asso: Association, message: string}> {
        try {
            const asso = await this.associationService.getById(+req.params.id);
            if (!asso || asso == undefined) {
                throw new Error("Pas d'établissement à cet id");
            }
            return { asso, message: "Voici l'associations" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ asso: Association, message: string}> {
        try {
            const asso = await this.associationService.update(+req.params.id, req.body)
            return { asso, message:"Votre profil a bien été modifié"}
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{ message: string }> {        try {
            await this.associationService.delete(+req.params.id);
            return { message: "Votre compte a bien été supprimé " };
        } catch (error) {
            throw new Error(error.message)
        }
    }
}