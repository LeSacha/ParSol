import { User } from "../../entities/users/user/User";
import { UserService } from "../../services/Users/UserService";
import { Request, Response } from "express"

export class UserController {
    private userService = new UserService();

    async create(req: Request, res: Response, next: Function): Promise<{ data: {user: Partial<User[]>}, date: Date, message: string  }> {
        try {
            const user: User[] = await this.userService.create(req.body)
            return { data: { user }, date: new Date(), message: "Votre compte a bien ete créé" }
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ data: {user: User}, date: Date, message: string }> {
        try {
            const user = await this.userService.update(+req.params.id, req.body)
            return { data: {user}, date: new Date(), message:"Modifications effectuées"}
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{ date: Date,message: string }> {
        try {
            const user = await this.userService.getById(+req.params.id);
            if (!user || user === undefined) {
                throw new Error("Pas de compte à cet id");
            }
            await this.userService.delete(+req.params.id);
            return { date: new Date(), message: "Votre compte a bien été supprimé " };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{data:{user:User}, date:Date, message: string}> {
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
}