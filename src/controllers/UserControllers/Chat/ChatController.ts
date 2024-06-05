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
import { send } from "../../../utils/nats";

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

  //Partie ms

  async getAllChatWithNats(
    req: RequestwithUser,
    res: Response,
    next: Function
  ) {
    try {
      const userId: number = req.user.id;
      const response = await send("chatGetAll", { userId });

      if (response.error) {
        throw new Error(response.error);
      }

      res.status(200).json({
        message: `Chats de l'utilisateur ${userId}`,
        data: { chatList: response.data },
        date: new Date(),
      });
    } catch (error) {
      next(error);
    }
  }

  async createChatWithNats(req: Request, res: Response, next: Function) {

    const chat = await send("creatChat", req.body);

    res.status(201).json({
      message: "Chat créé avec succès",
      data: { chat },
      date: new Date(),
    });
    return;
  }

  async readChat(req: Request, res: Response, next: Function) {
    try {
      // Récupération de l'id du user dans le payload
      // const userId: number = req.user.id;
      console.log("log1 controller");

      // Est-ce que le chat existe ?
      const chatId = req.params.id;
      console.log("🚀 ~ ChatController ~ readChat ~ chatId:", chatId);
      
      const response = await send("readChat", { chatId });
      
      if (!response || response.error) {
        console.error("Erreur lors de la récupération du chat:", response?.error);
        return res.status(404).json({ error: "Le chat n'existe pas" });
      }

      console.log("🚀 ~ send ~ res:", response);
      return response.data; // Renvoyer la réponse
    } catch (error) {
      return res.status(500).json({ error: "Erreur interne du serveur" });
    }
  }
}
