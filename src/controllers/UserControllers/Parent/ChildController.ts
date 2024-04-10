import { Child } from "../../../entities/users/user/parent/Child";
import { ChildService } from "../../../services/Users/Parent/ChildService";
import {Request, Response} from "express";
import { ParentService } from "../../../services/Users/Parent/ParentService";


export class ChildController {


    private childService = new ChildService()
    private parentService = new ParentService()

    async create(req: Request, res : Response, next : Function) : Promise<{child: Child, message : string}> {


        try {  

            const parent = await this.parentService.getById(req.body.parentId)
            const child: Child = await this.childService.create(req.body);
            console.log(parent)    
            return {child, message: "Enfant créé"}
            
        } catch(error) {};
        }

       async getAll(req: Request, res: Response, next: Function): Promise<{ child: Child[] }> {
            try {
                const child: Child[] = await this.childService.getAll();
                return { child };
    
            } catch (error) {
                throw new Error(error.message)
            }
        }
        
    async updateChild(req: Request, res: Response, next: Function): Promise<{ child: Child, message: string}> {

            try {
                const child = await this.childService.updateChild(+req.params.id, req.body)
                return { child, message:"Modification prises en compte"}
            } catch (error) {
                throw new Error(error.message)
            }
        
        }

    
    async delete(req: Request, res: Response, next: Function): Promise<{ message: string }> {

            try {
                await this.childService.delete(+req.params.id);
                return { message: " L'enfant a bien été supprimé " };
    
            } catch (error) {
                throw new Error(error.message)
            }
        }
    
}