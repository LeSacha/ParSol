import { DeepPartial } from "typeorm";
import { AppDataSource } from "../../../data-source";
import { Message } from "../../../entities/users/chat/Message";
import { MessageData } from "../../../type";


export class MessageService {
    private messageRepository = AppDataSource.getRepository(Message);

    async create(data:any): Promise<Message[]> { 
        const message = this.messageRepository.create(data);
        await this.messageRepository.save(message);
        return message;
    }

}
