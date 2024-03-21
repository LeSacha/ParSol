import { Association } from "../../../entities/users/user/asso/Association";
import { Request, Response } from "express"
import { ParentService } from "../../../services/Users/Parent/ParentService";
import { Parent } from "../../../entities/users/user/parent/Parent";


export class ParentController {
    private parentService = new ParentService();

    async create(req: Request, res: Response, next: Function): Promise<{ parent: Parent, message: string }> {
        try {
            const parent: Parent = await this.parentService.create(req.body)
            return { parent, message: "Utilisateur créé" };
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }
}