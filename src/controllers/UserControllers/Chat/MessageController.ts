import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { MessageService } from "../../../services/Users/Chat/MessageService";
import { Message } from "../../../entities/users/chat/Message";
import { MessageCreationBody } from "./interface";
import { validateOrReject } from "class-validator";
import { CreateMessageDto } from "./dto/createMessageDto";
import { plainToClass } from "class-transformer";
import { CreateChatDto } from "./dto/createChatDto";

export class MessageController {
    private messageService = new MessageService();
    private chatService = new ChatService();

    async create(req: Request, res: Response, next: Function) {
        try {
            
            //utilisateur connecté ?
            //******** middleware */

            //on prend l'id du user 
            const userId = req.body.user.id

            const createMessageDto = plainToClass(CreateMessageDto,req.body);

            //est ce que le chat existe ?
            await this.chatService.getById(createMessageDto.chatId)

            //autorisation à publier dans le chat ?
            await this.chatService.isUserInChat(userId,createMessageDto.chatId)
            
            // les données du body sont valides ?
            await validateOrReject(createMessageDto).catch((errors) => {
                throw new Error(JSON.stringify(errors));
                //console.log('Promise rejected (validation failed). Errors: ', errors);
            });

            //enregistrement du message
            const message: Message = await this.messageService.create(
                createMessageDto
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
