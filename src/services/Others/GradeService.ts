import { AppDataSource } from "../../data-source";
import { Grade } from "../../entities/others/Grade";
import { SchoolService } from "./SchoolService";

export class GradeService {
    private gradeRepository = AppDataSource.getRepository(Grade);
    private schoolService = new SchoolService();

    async create(body: any): Promise<Grade> {
        try {
            const school = await this.schoolService.getById(body.schoolId);
            const grade = this.gradeRepository.create(body) as unknown as Grade;
            this.gradeRepository.merge(grade, {school: school});
            await this.gradeRepository.save(grade);
            return grade
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getAll(): Promise<Grade[]> {
        try {
            return await this.gradeRepository.find({relations: ["school"]})
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(id: number): Promise<Grade> {
        try {
            return await this.gradeRepository.findOne({
                where: { id },
                relations: ["school"],
                select: {
                    id: true,
                    grade: true,
                    school: {
                        id: true,
                        name: true
                    }
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(id: number, body: any): Promise<Grade> {
        try {
            await this.gradeRepository.update(id, body);
            return this.gradeRepository.findOne({
                where: { id },
                relations: { school: true },
                select: {
                    id: true,
                    grade: true,
                    school: {
                        id: true,
                        name: true
                    }
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(id: number): Promise<boolean> {
        try {
            await this.gradeRepository.delete(id);
            return true
        } catch (error) {
            throw new Error(error.message)
        }
    }  
}