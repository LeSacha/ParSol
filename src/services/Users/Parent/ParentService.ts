import { CreateParentDTO } from "../../../controllers/UserControllers/dto/CreateParentDTO";
import { AppDataSource } from "../../../data-source";
import { User } from "../../../entities/users/user/User";
import { Parent } from "../../../entities/users/user/parent/Parent";
import { UserService } from "../UserService";



export class ParentService {

    private parentRepository = AppDataSource.getRepository(Parent);

    private userService = new UserService ()


    async create(body: CreateParentDTO): Promise<Parent> {
        try {

            
            const parent = this.parentRepository.create(body) 
           
            await this.parentRepository.save(parent);
            return parent;
        }
        catch(error) {
            throw new Error() 
        }

    }

    async getById(id: number): Promise<Parent> {
        try {
            return  this.parentRepository.findOne({
                where: {userId : id},
                /*select: {
                    email: true,
                    role: true}*/
                }) 
                
            } catch (error) {
                throw new Error (error.message);
            }
        }
    

    async update(id:number,data : { firstname: string, lastname: string}  ) : Promise<Parent> {
        try{
            await this.parentRepository.update(id,data)
            return this.parentRepository.findOne({where: {id}})

        } catch (error) {
            throw new Error(error.message)

        }
    
    }
    async delete(id: number): Promise<boolean> {
        try {
            await this.parentRepository.delete( id );
            return true;

        } catch (error) {
            throw new Error(error.message)
        }
    }


    

}