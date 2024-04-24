import { CreateUserDto } from "../../controllers/UserControllers/dto/createUserDto";
import { AppDataSource } from "../../data-source";
import { User } from "../../entities/users/user/User";
import { Association } from "../../entities/users/user/asso/Association";
import { NotFoundError } from "../../errors/errors";

export class UserService {
    private userRepository = AppDataSource.getRepository(User);
    private associationRepository = AppDataSource.getRepository(Association);

    async create(body:CreateUserDto): Promise<User> {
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
                    id:true,
                    password: true
                }
            })
        } catch (error) {
            throw new Error(error.message)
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

    async updatePassword(id:number, data : { password?: string}) : Promise<User> {
        try{
            await this.userRepository.update(id,data)
            return this.userRepository.findOne({where: {id}})

        } catch (error) {
            throw new Error(error.message)

        }

    }

    async readMe(id:number):Promise<Partial<User>>{        
        const user = this.userRepository.findOne({
            where: { id },
            select: {
                email: true,
                role: true,
                id:true,
            }
        })
        if (user === null){
            throw new NotFoundError("Pas d'informations trouvé dans la bdd pour le user courant")
        }
        return user
    }

}
