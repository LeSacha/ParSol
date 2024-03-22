import { AppDataSource } from "../../data-source";
import { School } from "../../entities/others/School";
import { Association } from "../../entities/users/user/asso/Association";
import { AssociationService } from "../Users/Asso/AssoService";

export class SchoolService {
    private schoolRepository = AppDataSource.getRepository(School)
    private assoService = new AssociationService()

    async create(body: any): Promise<School> {
        try {
            const asso = await this.assoService.getById(body.assoId);
            const school = this.schoolRepository.create(body) as unknown as School;
            console.log(school);
            this.schoolRepository.merge(school, {asso: asso});
            await this.schoolRepository.save(school);
            return school
        } catch (error) {
            throw new Error(error.message)
        }
    }
}