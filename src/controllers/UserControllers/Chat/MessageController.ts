import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { MessageService } from "../../../services/Users/Chat/MessageService";
import { Message } from "../../../entities/users/chat/Message";
import { MessageCreationBody } from "./interface";
import { validateOrReject } from "class-validator";
import { CreateMessageDto } from "./dto/createMessageDto";

export class MessageController {
    private messageService = new MessageService();

    async create(req: Request, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** */
            //est ce que le chat existe ?
            //******** */
            //autorisation à publier dans le chat ?
            //******** */
            //useless mais est ce bien de le mettre pour signaler au user qu'il faut ce type de données ?
            const requestBody: MessageCreationBody = req.body;
            let createMessageDto = new CreateMessageDto();
            createMessageDto.message = requestBody.message;
            createMessageDto.chat = requestBody.chat;
            createMessageDto.user = requestBody.user;
            //const body = plainToClass(CreateChatDto, req.body);
            //utilisateur connecté ?
            //******** */

            // les données du body sont valides ?
            await validateOrReject(createMessageDto).catch((errors) => {
                throw new Error(JSON.stringify(errors));
                //console.log('Promise rejected (validation failed). Errors: ', errors);
            });

            //enregistrement du message
            const message: Message = await this.messageService.create(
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
        
        try {
        //utilisateur connecté ?
        //******** */

        //recupération du message dans la bdd
        //******** */
        const message: Message = await this.messageService.getById(
            +req.params.id
        );
        //autorisation à supprimer le message ?
        //******** USER 3 CHECK*/ 
        if(message.userId!=3){
        res.status(403).json({ erreur: "Vous n'avez pas l'autorisation de supprimer ce message" });
        }
        //suppression et confirmation suppression
        await this.messageService.delete(+req.params.id)
        res.status(204).json({ message:"Si le message existait il a été supprimé" });  
            
        } catch (err) {
        res.status(500).json({ erreur: err.message });  
        }
    }
}
