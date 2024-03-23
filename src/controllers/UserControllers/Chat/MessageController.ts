import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { MessageService } from "../../../services/Users/Chat/MessageService";
import { Message } from "../../../entities/users/chat/Message";
import { MessageCreationBody } from "./interface";

export class MessageController {
    private messageService = new MessageService();

    async create(req: Request, res: Response, next: Function) {
        //utilisateur connecté ?
        //******** */
        //est ce que le chat existe ?
        //******** */
        //autorisation à publier dans le chat ?
        //******** */
        try {
            const requestBody: MessageCreationBody = req.body;
            
            //les données du body sont valides ?
            if (requestBody === null || requestBody === undefined) {
                throw new Error("Pas d'objet envoyé");
            }
            if (
                requestBody.message === null ||
                requestBody.message === undefined ||
                requestBody.message === ""
            ) {
                throw new Error("Message vide");
            }
            if (requestBody.userId === null || requestBody.userId === undefined) {
                throw new Error("Pas de user associé au message");
            }
            if (requestBody.chatId === null || requestBody.chatId === undefined) {
                throw new Error("Pas de chat associé au message");
            }

            //enregistrement du message
            const message: Message[] = await this.messageService.create(
                requestBody
            );

            //envoie message de confirmation
            return {
                data: { message },
                date: new Date(),
                message: "le message a bien été envoyé",
            };
        } catch (err) {
            res.send(err.message);
        }
    }



    async delete(req: Request, res: Response, next: Function) {

    }
}
