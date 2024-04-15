import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { Chat } from "../../../entities/users/chat/Chat";
import { UserHasChat } from "../../../entities/users/chat/UserHasChat";
import { ChatCreationBody, ChatUserData } from "./interface";
import { CreateChatDto } from "./dto/createChatDto";
import { validateOrReject } from "class-validator";
import { plainToClass } from "class-transformer";
import { RequestwithUser } from "../../../type";

export class ChatController {
    private chatService = new ChatService();

    async getAll(req: RequestwithUser, res: Response, next: Function) {
        //utilisateur connecté ?
        //******** middleware */

        //récupération de l'id du user dans le payload
        const userId: number = req.user.id;

        //récupération de tous les id des chat où le user est présent
        const chatIdList: number[] = await this.chatService.getChatListByUserId(
            userId
        );

        //récupération de tous les chats
        const chatList: Chat[] = [];
        Promise.all(
            chatIdList.map(async (chatId) => {
                const chat = await this.chatService.getById(chatId);
                return chat;
            })
        );
        res.status(200).json({
            message: `Chats de l'utilisateur ${userId}`,
            data: { chatList },
            date: new Date(),})        

    }

    async create(req: Request, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******* middleware */

            //création d'un CreateChatDto
            const createChatDto = plainToClass(CreateChatDto, req.body);

            // les données du body sont valides ?
            await validateOrReject(createChatDto).catch((errors) => {
                throw new Error(JSON.stringify(errors));
                //console.log('Promise rejected (validation failed). Errors: ', errors);
            });

            //est ce que le chat est nouveau ?
            //comment on check ? avec le name ?
            //avec le fait qu'il ne peut y avoir qu'un chat liant certains user entre eux ?

            //enregistrement du chat dans la bdd
            const chat = await this.chatService.create(createChatDto);

            const userHasChat: Promise<UserHasChat[]> = Promise.all(
                createChatDto.users.map((user) => {
                    return this.chatService.createUserHasChat({
                        chat: chat.id,
                        user,
                    });
                })
            );

            return res.status(201).json({
                message: "Chat créé avec succès",
                data: { chat, userHasChat },
                date: new Date()
            });
        } catch (err) {
            res.status(500).json({
                message: err.message,
            });
        }
    }

    async read(req: RequestwithUser, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** middleware */

            //récupération de l'id du user dans le payload
            const userId: number = req.user.id;

            //est ce que le chat existe ?
            const isChat = await this.chatService.isChat(+req.params.id);
            if (!isChat) {
                res.status(404).json({ erreur: "Le chat n'existe pas" });
                return;
            }

            //le user a il l'autorisation de voir les messages du chat ?
            const isAuthorised: boolean = await this.chatService.isUserInChat(
                userId,
                +req.params.id
            );
            if (!isAuthorised) {
                return res.status(403).json({
                    erreur: "Vous n'avez pas l'autorisation d'accéder à ce chat",
                });
            }

            // Récupéreration du chat par ID dans la bdd
            const chat: Chat = await this.chatService.getById(+req.params.id);
            return res.status(200).json({ data: { chat }, date: new Date() });
        } catch (err) {
            return res.status(500).json({ erreur: err.message });
        }
    }
}
