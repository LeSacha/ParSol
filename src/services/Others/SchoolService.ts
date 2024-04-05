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
            // console.log(asso);
            const school = this.schoolRepository.create(body) as unknown as School;
            // console.log(school);
            this.schoolRepository.merge(school, {asso: asso});
            await this.schoolRepository.save(school);
            return school
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getAll(): Promise<School[]> {
        try {
            const schools = await this.schoolRepository.find();
            return schools
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(id: number): Promise<School> {
        try {
            return await this.schoolRepository.findOne({
                where: { id},
                relations: {asso: true},
                select: {
                    id: true,
                    name: true,
                    zip_code: true,
                    city: true,
                    code: true,
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(id: number): Promise<void> {
        try {
            await this.schoolRepository.delete( id );
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(id: number, body: any): Promise<School> {
        try {
            await this.schoolRepository.update(id, body);
            return this.schoolRepository.findOne({
                where: { id },
                relations: { asso: true },
                select: {
                    id: true,
                    name: true,
                    zip_code: true,
                    city: true,
                    code: true,
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }
}