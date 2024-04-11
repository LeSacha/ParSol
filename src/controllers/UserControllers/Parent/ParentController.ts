import { plainToClass } from "class-transformer";
import { Parent } from "../../../entities/users/user/parent/Parent";
import { ParentService } from "../../../services/Users/Parent/ParentService";
import {Request, Response} from "express"
import { CreateParentDTO } from "../dto/CreateParentDTO";
import { validateOrReject } from "class-validator";



export class ParentController {

    private parentService = new ParentService()

    async create(req: Request, res : Response, next : Function)  {
        try {  


            const createParentDto = plainToClass(CreateParentDTO,req.body)
            //Vérification du body
            await validateOrReject(createParentDto).catch((errors) => {
                console.log('Promise rejected (validation failed). Errors: ', errors);
                throw new Error(JSON.stringify(errors))
            })

            const parentExist =  await this.parentService.getById(createParentDto.userId);
            console.log(parentExist)
            if(parentExist) {
                console.log("parentExist")
                 res.status(400).json({message : "Profil déjà existant"})
                 return
              //throw new Error()
              
            }
            
            
            
            const parent: Parent = await this.parentService.create(createParentDto);
            return {data:{parent}, message: "Profil créé"}
    
        } catch(err) {
             res.send(err)
        };
        }

        async getById(req: Request, res: Response, next: Function): Promise<{data:{parent:Parent}, date:Date, message: string}> {
            try {
              const parent = await this.parentService.getById(+req.params.id);
              if ( !parent || parent === undefined) {
                throw new Error("Pas de compte à cette id");
              }
              return {data:{parent: parent}, date:new Date(), message: "Compte connecté"};
            } catch (err) {
              res.send(err.message);
            }
          }
    
        async update(req: Request, res: Response, next: Function): Promise<{ parent: Parent, message: string}> {
            try {
                const parent = await this.parentService.update(+req.params.id, req.body)
                return { parent, message:"Modification prises en compte"}
            } catch (error) {
                throw new Error(error.message)
            }
        
        }

        async delete(req: Request, res: Response, next: Function): Promise<{ message: string }> {
            try {
                await this.parentService.delete(+req.params.id);
                return { message: " Le compte a bien été supprimé " };
    
            } catch (error) {
                throw new Error(error.message)
            }
        }
}
