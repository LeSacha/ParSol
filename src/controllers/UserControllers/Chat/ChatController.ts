import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { Chat } from "../../../entities/users/chat/Chat";
import { UserHasChat } from "../../../entities/users/chat/UserHasChat";
import { ChatCreationBody, ChatUserData } from "./interface";
import { CreateChatDto } from "./dto/createChatDto";
import { validateOrReject } from "class-validator";

export class ChatController {
    private chatService = new ChatService();

    async create(req: Request, res: Response, next: Function) {
        try {
            //useless mais est ce bien de le mettre pour signaler au user qu'il faut ce type de données ?
            const requestBody: ChatCreationBody = req.body;
            let createChatDto = new CreateChatDto();
            createChatDto.name=requestBody.name;
            createChatDto.users=requestBody.users;
            //utilisateur connecté ?
            //******** */

            //est ce que le chat est nouveau ?
            //comment on check ? avec le name ?
            //avec le fait qu'il ne peut y avoir qu'un chat liant certains user entre eux ?

           // les données du body sont valides ?
           await validateOrReject(createChatDto)
           .catch(errors => {
            throw new Error(JSON.stringify(errors))
            //console.log('Promise rejected (validation failed). Errors: ', errors);
          });

            //enregistrement du chat dans la bdd
            const chat = await this.chatService.create(
                {name:createChatDto.name}
            );
            
            const userHasChat = Promise.all(createChatDto.users.map((user)=>{
                return this.chatService.createUserHasChat({
                    chat: chat.id,
                    user,
                });

            }))
            //enregistrement de deux lignes de userHasChat avec les ID des users concernés
            // const chatUserData_1: ChatUserData = {
            //     chat: chat.id,
            //     user:createChatDto.users[0],
            // };
            // const chatUserData_2: ChatUserData = {
            //     chat: chat.id,
            //     user: createChatDto.users[1],
            // };

            // const userHasChat_1: UserHasChat[] =
            //     await this.chatService.createUserHasChat(chatUserData_1);
            // const userHasChat_2: UserHasChat[] =
            //     await this.chatService.createUserHasChat(chatUserData_2);
            // const userHasChat: UserHasChat[] =[...userHasChat_1,...userHasChat_2]

            res.status(201).json({
                message: "Chat créé avec succès",
                data: { chat, userHasChat },
                date: new Date(),
            });
        } catch (err) {
            res.status(500).json({
                message: err.message,
            });
        }
    }

    async read(req: Request, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** */

            //est ce que le chat existe ?
            const isChat = await this.chatService.isChat(+req.params.id);
            if (!isChat) {
                return res.status(404).json({ erreur: "Chat non trouvé" });
            }
            //le user a il l'autorisation de voir les messages du chat ?
            //ATTENTE PARTIE AUTHENTICATION
            // const hasAccess: boolean = await this.chatService.isUserInChat(user.id, +req.params.id);
            // if (!hasAccess) {
            //     return res.status(403).json({ erreur: "Vous n'avez pas l'autorisation d'accéder à ce chat" });
            // }

            // Récupéreration du  chat par ID dans la bdd
            const chat: Chat = await this.chatService.getById(+req.params.id);
            return res.status(200).json({ data: { chat }, date: new Date() });
        } catch (err) {
            return res.status(500).json({ erreur: err.message });
        }
    }
}
