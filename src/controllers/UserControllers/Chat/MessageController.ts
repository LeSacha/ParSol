import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { MessageService } from "../../../services/Users/Chat/MessageService";
import { Message } from "../../../entities/users/chat/Message";
import { MessageCreationBody } from "./interface";
import { validateOrReject } from "class-validator";
import { CreateMessageDto } from "./dto/createMessageDto";
import { plainToClass } from "class-transformer";
import { CreateChatDto } from "./dto/createChatDto";
import { RequestwithUser } from "../../../type";

export class MessageController {
    private messageService = new MessageService();
    private chatService = new ChatService();

    async create(req: RequestwithUser, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** middleware */

            //récupération de l'id du user dans le payload
            const userId:number = req.user.id;

            //création d'un CreateMessageDto
            const createMessageDto = plainToClass(CreateMessageDto, req.body);

            //est ce que le chat existe ?
            const isChat:boolean = await this.chatService.isChat(
                createMessageDto.chatId
            );
            if (!isChat) {
                res.status(404).json({ erreur: "Le chat n'existe pas" });
                return;
            }

            //autorisation à publier dans le chat ?
            const isAuthorised:boolean = await this.chatService.isUserInChat(
                userId,
                createMessageDto.chatId
            );
            if (!isAuthorised) {
                res.status(403).json({
                    erreur: "Vous n'avez pas l'autorisation de supprimer ce message",
                });
                return;
            }

            // les données du body sont valides ?
            await validateOrReject(createMessageDto).catch((errors) => {
                throw new Error("JSON.stringify(errors)");
                //console.log('Promise rejected (validation failed). Errors: ', errors);
            });

            //enregistrement du message
            const message: Message = await this.messageService.create(
                createMessageDto
            );

            //envoie message de confirmation
            res.status(201).json({
                data: { message },
                date: new Date(),
                message: "le message a bien été envoyé",
            });
            return 
        } catch (err) {
            res.send(err.message);
        }
    }

    async delete(req: RequestwithUser, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** middleware */

            //récupération de l'id du user dans le payload
            const userId:number = req.user.id;

            //recupération du message dans la bdd
            const message: Message = await this.messageService.getById(
                +req.params.id
            );

            //autorisation à supprimer le message ?
            if (message.userId != userId) {
                res.status(403).json({
                    erreur: "Vous n'avez pas l'autorisation de supprimer ce message",
                });
                return;
            }

            //suppression et confirmation suppression
            await this.messageService.delete(+req.params.id);
            res.status(204).json({
                message: "Si le message existait il a été supprimé",
            });
        } catch (err) {
            res.status(500).json({ erreur: err.message });
        }
    }
}
