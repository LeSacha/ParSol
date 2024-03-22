import { AppDataSource } from "../../data-source";
import { Grade } from "../../entities/others/Grade";
import { School } from "../../entities/others/School";
import { SchoolService } from "./SchoolService";

export class GradeService {
    private gradeRepository = AppDataSource.getRepository(Grade);
    private schoolService = new SchoolService();

    // async create(body:any): Promise<Grade> {
    //     try {
    //         const school = await this.schoolService.create(body) as unknown as School;
    //         const grade = this.gradeRepository.create(body) as unknown as Grade;
    //         school.grade = grade;
    //         await this.gradeRepository.save(grade);
    //         return grade;
            
    //     } catch (error) {
            
    //     }
    // }
}