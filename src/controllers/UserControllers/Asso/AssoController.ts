import { Association } from "../../../entities/users/user/asso/Association";
import { AssociationService } from "../../../services/Users/Asso/AssoService";
import { Request, Response } from "express"
import { CreateAssoDto } from "../dto/createUserDto";
import { validateOrReject } from "class-validator";
import { plainToClass } from "class-transformer";
import { UserService } from "../../../services/Users/UserService";
import { Role } from "../../../entities/users/user/User";

interface RequestwithUser extends Request{
    user: { id: number, email: string, role: Role }
}

export class AssociationController {
    private associationService = new AssociationService();
    private userService = new UserService();
    async create(req: Request, res: Response, next: Function): Promise <{ data: {asso: Association}, date: Date, message: string}> {
        try {
            const createAssoDTO = plainToClass(CreateAssoDto, req.body);

            await validateOrReject(createAssoDTO).catch((errors) => {
                console.log("Promise rejected (validation failed). Errors: ", errors);
                throw new Error(JSON.stringify(errors));
              });
            const asso = await this.associationService.create(createAssoDTO)
            return ({ data: {asso}, date: new Date(), message : "Votre compte a bien ete créé" })
        } catch (error) {
            throw new Error("Erreur lors de la creation");
        }
    }

    async getAll(req: Request, res: Response, next: Function): Promise<{ data: {asso: Association[]}, date: Date, message: string}> {
        try {
            const asso = await this.associationService.getAll()
            return { data: {asso}, date: new Date(), message: "Liste des associations" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async getById(req: Request, res: Response, next: Function): Promise<{ data: {asso: Association},date: Date, message: string}> {
        try {
            const asso = await this.associationService.getById(+req.params.id);
            if (!asso || asso == undefined) {
                throw new Error("Pas d'établissement à cet id");
            }
            return { data: {asso}, date: new Date(), message: "Voici l'association" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async update(req: Request, res: Response, next: Function): Promise<{ data: {asso: Association}, date: Date, message: string}> {
        try {
            const asso = await this.associationService.update(+req.params.id, req.body)
            return { data: {asso}, date: new Date(), message:"Votre profil a bien été modifié"}
        } catch (error) {
            throw new Error(error.message)
        }
    }

    async delete(req: Request, res: Response, next: Function): Promise<{ date: Date, message: string }> {        
        try {
            await this.associationService.delete(+req.params.id);
            return { date: new Date(), message: "Votre compte a bien été supprimé" };
        } catch (error) {
            throw new Error(error.message)
        }
    }

}