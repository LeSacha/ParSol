import { DeepPartial } from "typeorm";
import { CreateChatDto } from "../../../controllers/UserControllers/Chat/dto/createChatDto";
import { AppDataSource } from "../../../data-source";
import { Chat } from "../../../entities/users/chat/Chat";
import { Message } from "../../../entities/users/chat/Message";
import { UserHasChat } from "../../../entities/users/chat/UserHasChat";
import { NotFoundError } from "../../../errors/errors";

export class ChatService {
    private chatRepository = AppDataSource.getRepository(Chat);
    private userHasChatRepository = AppDataSource.getRepository(UserHasChat);

    async getAll(userId) {}

    async create({ name }: CreateChatDto) {
        const chat = this.chatRepository.create({ name });
        await this.chatRepository.save(chat);
        return chat;
    }

    async createUserHasChat(body: Record<string, any>) {
        const userHasChat = this.userHasChatRepository.create(body);
        await this.userHasChatRepository.save(userHasChat);
        return userHasChat;
    }

    async getById(id: number) {
        try {
            return this.chatRepository.findOneOrFail({
                where: { id },
                relations: { messages: true },
            });
        } catch (err) {
            throw new Error();
        }
    }

    async isUserInChat(userId: number, chatId: number) {
        const user = await this.userHasChatRepository.findOne({
            where: { userId, chatId},
        });
        console.log("🚀 ~ ChatService ~ isUserInChat ~ user:", user)
        
        
        if (user===null) {
            return false;
        } else {
            return true;
        }
    }

    // async usersAlreadyInChat(userIds: number[]): Promise<boolean> {
    //     try {
    //         await Promise.all(userIds.map(async (userId) => {
    //             const userChats = await this.userHasChatRepository.find({ where: { userId } });
    //         }));
    //         return true;
    //     } catch (error) {
    //         return false;
    //     }
    // }

    async isChat(chatId: number) {
        const chat = await this.chatRepository.findOne({
            where: { id:chatId },
        });
        console.log("🚀 ~ ChatService ~ isChat ~ chat:", chat)        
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
