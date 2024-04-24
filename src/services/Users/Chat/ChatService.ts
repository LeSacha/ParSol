import { DeepPartial } from "typeorm";
import { CreateChatDto } from "../../../controllers/UserControllers/Chat/dto/createChatDto";
import { AppDataSource } from "../../../data-source";
import { Chat } from "../../../entities/users/chat/Chat";
import { Message } from "../../../entities/users/chat/Message";
import { UserHasChat } from "../../../entities/users/chat/UserHasChat";
import { NotFoundError } from "../../../errors/errors";
import { UserHasChatDto } from "../../../controllers/UserControllers/Chat/dto/createUserHasChatDto";

export class ChatService {
    private chatRepository = AppDataSource.getRepository(Chat);
    private userHasChatRepository = AppDataSource.getRepository(UserHasChat);

    async create({ name }: CreateChatDto) {
        const chat = this.chatRepository.create({ name });
        await this.chatRepository.save(chat);
        return chat;
    }

    async createUserHasChat(body: UserHasChatDto) {
        const userHasChat = this.userHasChatRepository.create(body);
        await this.userHasChatRepository.save(userHasChat);
        return userHasChat;
    }

    async getById(id: number) {
        const chat = this.chatRepository.findOne({
            where: { id },
            relations: { messages: true },
        });
        if (chat === null) {
            throw new NotFoundError("No chat found");
        }
        return chat 
    }

    async isUserInChat(userId: number, chatId: number) {
        const user = await this.userHasChatRepository.findOne({
            where: { userId, chatId },
        });
        if (user === null) {
            return false;
        } else {
            return true;
        }
    }

    async isChat(chatId: number) {
        const chat = await this.chatRepository.findOne({
            where: { id: chatId },
        });
        if (chat === null) {
            return false;
        } else {
            return true;
        }
    }

    async getChatListByUserId(userId: number) {
        const listOfChats = await this.userHasChatRepository.find({
            where: { userId },
            select: { chatId: true },
        });
        if (listOfChats.length === 0) {
            throw new NotFoundError("No chat found");
        }
        const chatIds: number[] = listOfChats.map((chat) => chat.chatId);
        return chatIds;
    }
}
