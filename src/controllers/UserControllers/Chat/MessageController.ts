import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { MessageService } from "../../../services/Users/Chat/MessageService";
import { Message } from "../../../entities/users/chat/Message";
import { MessageData } from "../../../type";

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
            const messageData: MessageData = req.body;

            //les données du body sont valides ?
            if (messageData === null || messageData === undefined) {
                throw new Error("Pas d'objet envoyé");
            }
            if (
                messageData.message === null ||
                messageData.message === undefined ||
                messageData.message === ""
            ) {
                throw new Error("Message vide");
            }
            if (messageData.user === null || messageData.user === undefined) {
                throw new Error("Pas de user associé au message");
            }
            if (messageData.chat === null || messageData.chat === undefined) {
                throw new Error("Pas de chat associé au message");
            }

            //enregistrement du message
            const message: Message[] = await this.messageService.create(
                messageData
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
