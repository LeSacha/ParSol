import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { Chat } from "../../../entities/users/chat/Chat";
import { UserHasChat } from "../../../entities/users/chat/UserHasChat";
import { CreateChatDto } from "./dto/createChatDto";
import { validateOrReject } from "class-validator";
import { plainToClass } from "class-transformer";
import { RequestwithUser } from "../../../type";
import {
    BadRequestError,
    ForbiddenError,
    NotFoundError,
} from "../../../errors/errors";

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
        const chatList: Chat[] = await Promise.all(
            chatIdList.map(async (chatId) => {
                const chat = await this.chatService.getById(chatId);
                return chat;
            })
        );
        
        res.status(200).json({
            message: `Chats de l'utilisateur ${userId}`,
            data: { chatList },
            date: new Date(),
        });
    }

    async create(req: Request, res: Response, next: Function) {
        //utilisateur connecté ?
        //******* middleware */

        //création d'un CreateChatDto
        const createChatDto = plainToClass(CreateChatDto, req.body);

        // les données du body sont valides ?
        await validateOrReject(createChatDto).catch((errors) => {
            throw new BadRequestError(JSON.stringify(errors));
        });

        //enregistrement du chat dans la bdd
        const chat = await this.chatService.create(createChatDto);

        const userHasChat: Promise<UserHasChat[]> = Promise.all(
            createChatDto.users.map((user) => {
                return this.chatService.createUserHasChat({
                    chatId: chat.id,
                    userId: user,
                });
            })
        );

        res.status(201).json({
            message: "Chat créé avec succès",
            data: { chat },
            date: new Date(),
        });
        return;
    }

    async read(req: RequestwithUser, res: Response, next: Function) {
        //utilisateur connecté ?
        //******** middleware */

        //récupération de l'id du user dans le payload
        const userId: number = req.user.id;
        console.log("log1 controller");
        

        //est ce que le chat existe ?
        const isChat = await this.chatService.isChat(+req.params.id);
        if (!isChat) {
            throw new NotFoundError("Le chat n'existe pas");
        }
        //le user a il l'autorisation de voir les messages du chat ?
        const isAuthorised: boolean = await this.chatService.isUserInChat(
            userId,
            +req.params.id
        );
        if (!isAuthorised) {
            throw new ForbiddenError(
                "Vous n'avez pas l'autorisation d'accéder à ce chat"
            );
        }

        // Récupéreration du chat par ID dans la bdd
        const chat: Chat = await this.chatService.getById(+req.params.id);
        res.status(200).json({ data: { chat }, date: new Date() });

        return;
    }
}
