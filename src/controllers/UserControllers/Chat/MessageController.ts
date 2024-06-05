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
import { BadRequestError, ForbiddenError, NotFoundError } from "../../../errors/errors";
import { emit, send } from "../../../utils/nats";

export class MessageController {
    private messageService = new MessageService();
    private chatService = new ChatService();

    async create(req: RequestwithUser, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** middleware */

            //récupération de l'id du user dans le payload
            const userId: number = req.user.id;

            //création d'un CreateMessageDto
            const createMessageDto = plainToClass(CreateMessageDto, req.body);

            // les données du body sont valides ?
            await validateOrReject(createMessageDto).catch((errors) => {
                throw new BadRequestError(JSON.stringify(errors));
            });

            //est ce que le chat existe ?
            const isChat: boolean = await this.chatService.isChat(
                createMessageDto.chatId
            );
            if (!isChat) {
                throw new NotFoundError("Le chat n'existe pas")

            }

            //autorisation à publier dans le chat ?
            const isAuthorised: boolean = await this.chatService.isUserInChat(
                userId,
                createMessageDto.chatId
            );
            if (!isAuthorised) {
                throw new ForbiddenError("Vous n'avez pas l'autorisation de publier dans ce chat")
            }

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
            return;
        } catch (err) {
            res.send(err.message);
        }
    }

    async delete(req: RequestwithUser, res: Response, next: Function) {
        //utilisateur connecté ?
        //******** middleware */

        //récupération de l'id du user dans le payload
        const userId: number = req.user.id;

        //recupération du message dans la bdd
        const message: Message = await this.messageService.getById(
            +req.params.id
        );

        //autorisation à supprimer le message ?
        if (message.userId != userId) {
            throw new ForbiddenError("Vous n'avez pas l'autorisation de supprimer ce message")
        }
        //suppression et confirmation suppression
        await this.messageService.delete(+req.params.id);
        res.status(204).json({
            message: "Si le message existait il a été supprimé",
        });
    }

    //Pour Nats ms
    async read(req: Request, res: Response, next: Function): Promise<any> {
        try {
          const data = await send("findOneMessage", { id: req.params.id });
          console.log("🚀 ~ MessageController ~ read ~ data:", data)
          res.json(data);
        } catch (err) {
          console.error(`Error in read method: ${err.message}`);
          res.status(500).json({ error: err.message });
        }
      }

      async createMessage(req: Request, res: Response, next: Function) {
        try {

            const message = await send("creatMessage", req.body)

            //envoie message de confirmation
            res.status(201).json({
                data: { message },
                date: new Date(),
                message: "le message a bien été envoyé",
            });
            return;
        } catch (err) {
            res.send(err.message);
        }
    }

}
