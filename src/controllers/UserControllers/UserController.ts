import { Role, User } from "../../entities/users/user/User";
import { UserService } from "../../services/Users/UserService";
import { Request, Response } from "express";
import { validateOrReject } from "class-validator";
import { plainToClass } from "class-transformer";
import { CreateUserDto } from "./Asso/dto/createAssoDto";

interface RequestwithUser extends Request{
    user: { id: number, email: string, role: Role }
}

export class UserController {
    private userService = new UserService();

    // creation user avant mise en place du token et authentification
    async create(req: RequestwithUser, res: Response, next: Function): Promise<{ data: {user: Partial<User[]>}, date: Date, message: string  }> {
        try {
            const createUserDTO = plainToClass(CreateUserDto, req.body);

            await validateOrReject(createUserDTO).catch((errors) => {
                console.log("Promise rejected (validation failed). Errors: ", errors);
                throw new Error(JSON.stringify(errors));
              });
             const user: User[] = await this.userService.create(req.body)
            return { data: { user }, date: new Date(), message: "Votre compte a bien ete créé" }
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async update(req: RequestwithUser, res: Response, next: Function): Promise<{ data: {user: User}, date: Date, message: string }> {
        try {
            const user = await this.userService.update(+req.params.id, req.body)
            return { data: {user}, date: new Date(), message:"Modifications effectuées"}
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: RequestwithUser, res: Response, next: Function): Promise<{ date: Date,message: string }> {
        try {
            const user = await this.userService.getById(+req.params.id);
            if (!user || user === undefined) {
                throw new Error("Pas de compte à cet id");
            }
            await this.userService.delete(+req.params.id);
            return { date: new Date(), message: "Votre compte a bien été supprimé " };
        } catch (err) {
            throw new Error(err.message)
        }
    }

    async getById(req: RequestwithUser, res: Response, next: Function): Promise<{data:{user:User}, date:Date, message: string}> {
        try {
          const user = await this.userService.getById(+req.params.id);
          if (!user || user === undefined) {
            throw new Error("Pas de compte à cet id");
          }
          return {data:{user:user}, date:new Date(), message: "voici le compte de l'utilisateur"};
        } catch (err) {
          res.send(err.message);
        }
      }

      async getAllUsers(req: RequestwithUser, res: Response, next: Function): Promise<{data:{user:User[]}, date:Date, message: string}> {
        try {
          const user = await this.userService.getAll();
          if (!user || user === undefined) {
            throw new Error("Pas de user");
          }
          return {data:{user}, date:new Date(), message: "voici la liste des users"};
        } catch (err) {
          res.send(err.message);
        }
      }
}