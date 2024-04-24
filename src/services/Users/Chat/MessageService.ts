import { CreateMessageDto } from "../../../controllers/UserControllers/Chat/dto/createMessageDto";
import { AppDataSource } from "../../../data-source";
import { Message } from "../../../entities/users/chat/Message";
import { NotFoundError } from "../../../errors/errors";

export class MessageService {
    private messageRepository = AppDataSource.getRepository(Message);

    
    
    async create(body: CreateMessageDto): Promise<Message> {
        const message = this.messageRepository.create(body);
        await this.messageRepository.save(message);
        return message;
    }

    async getById(id: number) {
        const message = await this.messageRepository.findOne({
            where: { id },
        });
        console.log(message)
        if (message===null) {
            throw new NotFoundError("Message not found");
        }
        return message
    }

    async delete(id: number) {
        return this.messageRepository.delete(id);
    }
}
