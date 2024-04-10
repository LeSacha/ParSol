import { CreateMessageDto } from "../../../controllers/UserControllers/Chat/dto/createMessageDto";
import { AppDataSource } from "../../../data-source";
import { Message } from "../../../entities/users/chat/Message";

export class MessageService {
    private messageRepository = AppDataSource.getRepository(Message);

    async create(body: CreateMessageDto): Promise<Message> {
        const message = this.messageRepository.create(body);
        await this.messageRepository.save(message);
        return message;
    }

    async getById(id: number) {
        try {
            return this.messageRepository.findOneOrFail({
                where: { id },
            });
        } catch (err) {
            throw new Error();
        }
    }

    async delete(id: number) {
        return this.messageRepository.delete(id);
    }
}
