import { AppDataSource } from "../../data-source";
import { User } from "../../entities/users/user/User";


export class UserService {
    private userRepository = AppDataSource.getRepository(User);

    async create(body:Record<string, any>): Promise<User> {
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
            return await this.userRepository.findOne({
                where: { email },
                select: {
                    email: true,
                    role: true,
                    password: true
                }
            })
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async updatePassword(id: number, data: {password: string}): Promise<User>{
        try {
            await this.userRepository.update(id, data);
            return this.userRepository.findOne({where: { id }})
            
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(id: number): Promise<boolean> {
        try {
            await this.userRepository.delete( id );
            return true;
            
        } catch (error) {
            throw new Error(error.message)
        }
    }
}
