import { User } from "../../entities/users/user/User";
import { UserService } from "../../services/Users/UserService";
import {Request, Response} from "express"
import { CreateUserDTO } from "./CreateUserDTO";
import { plainToClass } from "class-transformer";
import { validateOrReject } from "class-validator";

export class UserController{

    private userService = new UserService();


    //SE CONNECTER
    async create(req: Request, res : Response, next : Function) : Promise<{data: {user: User}, message : string}> {
    try {  
        const createUserDto = plainToClass(CreateUserDTO, req.body)
        // Vérification du body
        await validateOrReject(createUserDto).catch((errors) => {
          console.log('Promise rejected (validation failed). Errors: ', errors);
          throw new Error(JSON.stringify(errors))
        })
        const user: User = await this.userService.create(createUserDto);
        return {
          data:{user}, message: "Utilisateur créé"}

    } catch(error) {};
    }


    async getById(req: Request, res: Response, next: Function): Promise<{data:{user:User}, date:Date, message: string}> {
        try {
          const user = await this.userService.getById(+req.params.id);
          if ( !user || user === undefined) {
            throw new Error("Pas de compte à cette id");
          }
          return {data:{user:user}, date:new Date(), message: "Compte connecté"};
        } catch (err) {
          res.send(err.message);
        }
      }

      //SUPPRIMER COMPTE
    async delete(req: Request, res: Response, next: Function): Promise<{ message: string }> {
        try {
            await this.userService.delete(+req.params.id);
            return { message: " Le compte a bien été supprimé " };

        } catch (error) {
            throw new Error(error.message)
        }
    }

   

      //MODIFICATION MOT DE PASSE
      async updatePassword(req: Request, res: Response, next: Function): Promise<{ user: User, message: string}> {
        try {
            const user = await this.userService.updatePassword(+req.params.id, req.body)
            return { user, message:"Modification prises en compte"}
        } catch (error) {
            throw new Error(error.message)
        }
    
    }
}