import { Grade } from "../../entities/others/Grade";
import { GradeService } from "../../services/Others/GradeService";

export class GradeController {
    private gradeService = new GradeService()

    // async create(req: Request, res: Response, next: Function): Promise<{ grade: Grade, message: string }> {
    //     try {
    //         const grade: Grade = await this.gradeService.create(req.body);
    //         return { grade, message: "Niveau ajouté" };
    //     } catch (error) {
    //         throw new Error("Erreur lors de la creation");
    //     }
    // }
}