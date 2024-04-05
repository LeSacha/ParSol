import { AppDataSource } from "../../../data-source";
import { User } from "../../../entities/users/user/User";
import { Association } from "../../../entities/users/user/asso/Association";
import { UserService } from "../UserService";

export class AssociationService {
    private associationRepository = AppDataSource.getRepository(Association)
    private userService = new UserService();
    
    // fonction create qui crée le user et l'asso en même temps (userId ok)
    /*async create(body: any): Promise <Association> {
        try {
            const user = await this.userService.create(body) as unknown as User;
            const asso = this.associationRepository.create(body) as unknown as Association;
            asso.user = user
            await this.associationRepository.save(asso);
            return asso;
        } catch (error) {
            throw new Error(error.message)
        }
    }*/

    // fonction create qui crée l'asso (userId = null)      
    async create(body:{name: string, picture: string}): Promise<Association> {
        try {
            const asso = this.associationRepository.create(body);          
            await this.associationRepository.save(asso);
            return asso;
        } catch (error) {
            throw new Error ('erreur creation user');
        }
    }

    async getAll(): Promise<Association[]> {
        try {
            return await this.associationRepository.find({
                relations: { user: true },
                select: {
                    user: { id: true, email: true, role: true }
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(id: number): Promise<Association> {
        try {
            return await this.associationRepository.findOne({
                where: { id },
                relations: { user: true },
                select: { 
                    user: { id: true, email: true, role: true } }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(id: number, body: any): Promise<Association> {
        try {
            await this.associationRepository.update(id, body);
            return this.associationRepository.findOne({
                where: { id },
            })
    }   catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(id: number): Promise<void> {
        try {
            await this.associationRepository.delete( id );
        } catch (error) {
            throw new Error(error.message)
        }
    }
}