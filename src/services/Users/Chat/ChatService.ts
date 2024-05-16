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

    const chat = await this.chatRepository.findOne({
      where: { id },
      relations: { messages: true, 
        users:{user:true}    
         },
    });
    if (chat === null) {
      throw new NotFoundError("No chat found");
    }
    
    return chat;

  }
  // async getById(id: number) {
  //   console.log("log1 service");
  //   const chat = await this.chatRepository
  //     .createQueryBuilder("chat")
  //     .leftJoinAndSelect("chat.messages", "messages")
  //     .leftJoinAndSelect("chat.users", "users")
  //     .leftJoinAndSelect("users.user", "user")
  //     .leftJoinAndSelect("user.info_parent", "info_parent")
  //     .where("chat.id = :id", { id })
  //     .getOne();
  //   console.log("log2 service");
  //   if (!chat) {
  //     throw new NotFoundError("No chat found");
  //   }
  //   console.log("log3 service");
  //   console.log("🚀 ~ ChatService ~ getById ~ chat:", chat);
  
  //   return chat;
  // }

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
