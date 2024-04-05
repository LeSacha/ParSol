import { AppDataSource } from "../../data-source";
import { User } from "../../entities/users/user/User";
import { Association } from "../../entities/users/user/asso/Association";
import { AssociationService } from "./Asso/AssoService";


export class UserService {
    private userRepository = AppDataSource.getRepository(User);
    private associationRepository = AppDataSource.getRepository(Association);

    async create(body:any): Promise<User[]> {
        try {
            const user = this.userRepository.create(body);
            await this.userRepository.save(user);
            return user;
        } catch (error) {
            throw new Error ('erreur creation user');
        }
    }

    async getById(id: number): Promise <User> {
        try {
            return await this.userRepository.findOne({
                where: { id },
                select: {
                    email: true,
                    role: true
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getByEmail(email: string): Promise <User> {
        try {
            return  this.userRepository.findOne({where: { email }})
        } catch (error) {
            throw new Error(error)
        }
    }
    async getAll(): Promise<User[]> {
        try {
            return this.userRepository.find()
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(id: number, body: {email: string, password: string}): Promise<User>{
        try {
            await this.userRepository.update(id, body);
            return this.userRepository.findOne({where: { id }})
            
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(id: number): Promise<void> {
        try {
            await this.associationRepository.delete({ user: { id } });
            await this.userRepository.delete( id );
        } catch (error) {
            throw new Error(error.message)
        }
    }
}