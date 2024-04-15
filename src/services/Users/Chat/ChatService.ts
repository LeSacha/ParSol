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

    async getAll(userId){

    }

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
        try {
            await this.userHasChatRepository.findOneOrFail({
                where: { user: { id: userId }, chat: { id: chatId } },
            });
            return true;
        } catch (error) {
            return false;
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
        try {
            await this.userHasChatRepository.findOneOrFail({
                where: { chatId },
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getChatListByUserId(userId:number){
        const listOfChats =  await this.userHasChatRepository.find({
            where:{ userId },
            select:{chatId:true}
        })
        if (listOfChats.length===0) {
            throw new NotFoundError("No chat found");
        }

        const chatIds: number[] = listOfChats.map(chat => chat.chatId)
        return chatIds;

    }
}
