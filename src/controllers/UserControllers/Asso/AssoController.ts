import { Association } from "../../../entities/users/user/asso/Association";
import { AssociationService } from "../../../services/Users/Asso/AssoService";
import { Request, Response } from "express"


export class AssociationController {
    private associationService = new AssociationService();

    async create(req: Request, res: Response, next: Function): Promise<{ asso: Association[], message: string }> {
        try {
            const asso: Association[] = await this.associationService.create(req.body)
            return { asso, message: "Utilisateur créé" };
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }
}