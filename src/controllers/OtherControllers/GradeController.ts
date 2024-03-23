import { Grade } from "../../entities/others/Grade";
import { GradeService } from "../../services/Others/GradeService";
import { Request, Response } from "express"

export class GradeController {
    private gradeService = new GradeService()

    async create(req: Request, res: Response, next: Function): Promise<{ grade: Grade, message: string }> {
        try {
            const grade: Grade = await this.gradeService.create(req.body);
            return { grade, message: "Niveau ajouté" };
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async getAll(req: Request, res: Response, next: Function): Promise<{ grades: Grade[], message: string }> {
        try {
            const grades = await this.gradeService.getAll();
            return { grades, message: "Liste des niveaux scolaires" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{grade: Grade, message: string}> {
        try {
            const grade = await this.gradeService.getById(+req.params.id);
            if (!grade || grade == undefined) {
                throw new Error("Pas de niveau scolaire à cet id");
            }
            return { grade, message: "Niveau scolaire" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ grade: Grade, message: string}> {
        try {
            const grade = await this.gradeService.update(+req.params.id, req.body);
            if (!grade || grade == undefined) {
                throw new Error("Pas de niveau scolaire à cet id");
            }
            return { grade, message: "Niveau mis à jour" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{message: string}>{
        try {
            await this.gradeService.delete(+req.params.id)
            return {message: "Niveau scolaire supprimé avec succès"}
        } catch (error) {
            throw new Error(error.message)
        }
    }
}