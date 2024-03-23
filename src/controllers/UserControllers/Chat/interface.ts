import { Chat } from "../../../entities/users/chat/Chat";
import { User } from "../../../entities/users/user/User";

export interface ChatCreationBody {
    name: string;   
    users: number[];
 }

export interface MessageCreationBody {
    message: string;
    chatId: number;
    userId: number;
}

//on crée un body "artificlemment" donc les 'id' ont été retiré par rapport à MessageCreationBody par ex
export interface ChatUserData {
    chat: number;
    user: number;
}