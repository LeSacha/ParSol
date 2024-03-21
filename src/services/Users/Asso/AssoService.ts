import { AppDataSource } from "../../../data-source";
import { User } from "../../../entities/users/user/User";
import { Association } from "../../../entities/users/user/asso/Association";
import { UserService } from "../UserService";

export class AssociationService {
    private associationRepository = AppDataSource.getRepository(Association)
    private userService = new UserService();
    
    async create(body: any): Promise <Association> {
        try {
            const user = await this.userService.create(body) as unknown as User;
            const asso = await this.associationRepository.create(body) as unknown as Association;
            asso.user = user
            await this.associationRepository.save(asso);
            return asso;
        } catch (error) {
            throw new Error ('erreur création association')
        }
    }

}