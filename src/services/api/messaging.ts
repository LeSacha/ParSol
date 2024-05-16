import { useApi } from "../../hooks/useApi";

const api = useApi();

//Général du mailbox

export async function getMailBox() {
  try {
    const { data } = await api.get(`/api/chat`);
    console.log("test récupération des chats", data.data); 
    return data.data ; 
  } catch (error) {
    console.error(error);
    throw new Error("Erreur lors de la récupération des messages");
  }
}


//GetChat

export async function getChat(id: number){
  try {
      const { data } = await api.get(`/api/chat/${id}`);
      return data.data;
  } catch (error) {
      console.error(error);
      throw new Error("Erreur lors de la récupération du chat");
  }
}

export async function getInfo(userId:number) {
  try {
    const { data } = await api.get(`/api/user/parent/${userId}`);
    return data.data;
  } catch (error) {
    console.error(error);
    throw new Error("Erreur lors de la récupération des inbformation du user");
  }
}

//Post message 

export async function sendMessage(message: string, userId: number, chatId: number) {
  try {
    const messageData = { message, userId, chatId };
    const response = await api.post(`/api/message`, messageData);
    console.log("🚀 ~ sendMessage ~ response:", response)
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error("Erreur lors de l'envoi du message");
  }
}

