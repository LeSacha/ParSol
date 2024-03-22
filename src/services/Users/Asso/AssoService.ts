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
            const asso =  this.associationRepository.create(body) as unknown as Association;
            asso.user = user
            await this.associationRepository.save(asso);
            return asso;
        } catch (error) {
            throw new Error(error.message)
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

    /*async update2(id: number, body: any): Promise <Association> {
        try {
            const user = await this.userService.update(id, body) as unknown as User;
            const asso = await this.associationRepository.update(id, body) as unknown as Association;
            asso.user = user
            return this.associationRepository.findOne({
                where: { id },
                relations: { user: true },
                select: {
                    user: { id: true, email: true, role: true },
                }
            });
        } catch (error) {
            throw new Error(error.message)
        }
    }*/
    async delete(id: number): Promise<boolean> {
        try {
            const asso = await this.associationRepository.delete( id );
            return true;
        } catch (error) {
            throw new Error(error.message)
        }
    }
}