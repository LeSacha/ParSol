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
}