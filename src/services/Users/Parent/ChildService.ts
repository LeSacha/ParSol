import { AppDataSource } from "../../../data-source";
import { Grade } from "../../../entities/others/Grade";
import { Child } from "../../../entities/users/user/parent/Child";
import { ParentService } from "./ParentService";


export class ChildService {

    private childRepository = AppDataSource.getRepository(Child)

    private parentService = new ParentService ()

    async create(body:any): Promise<Child> {
        try {
            
            const parent = await this.parentService.getById(body.parentId) 
            const child = this.childRepository.create(body) as unknown as Child
            this.childRepository.merge(child, {parenthaschild : parent}) 
            await this.childRepository.save(child);
            return child;
        }
        catch(error) {
            throw new Error() 
        }

    }

    async getAll(): Promise<Child[]> {
        try {
            return await this.childRepository.find();

        } catch (error) {
            throw new Error(error.message);
        }
    }

    async updateChild(id:number,data : { firstname: string, lastname: string, dateofbirth : Date, grade: Grade}) : Promise<Child> {
        try{
            await this.childRepository.update(id,data)
            return this.childRepository.findOne({where: {id}})

        } catch (error) {
            throw new Error(error.message)

        }
    
    }

    
    async delete(id: number): Promise<boolean> {
        try {
            await this.childRepository.delete( id );
            return true;

        } catch (error) {
            throw new Error(error.message)
        }
    }


}