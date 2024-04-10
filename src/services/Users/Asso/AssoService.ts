import { AppDataSource } from "../../../data-source";
import { Association } from "../../../entities/users/user/asso/Association";



export class AssociationService {
    private associationRepository = AppDataSource.getRepository(Association)

    async create(body: any): Promise <Association[]> {
        try {
            const asso = this.associationRepository.create(body);
            await this.associationRepository.save(asso);
            return asso;
        } catch (error) {
            throw new Error ('erreur création association')
        }
    }

}