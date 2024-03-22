import { Request, Response } from "express";
import { ChatService } from "../../../services/Users/Chat/ChatService";
import { Chat } from "../../../entities/users/chat/Chat";

export class ChatController {
    private chatService = new ChatService();

    async create(req: Request, res: Response, next: Function) {
        try {
            //utilisateur connecté ?
            //******** */

            //est ce que le chat est nouveau ?
            //******** */

            //les données du body sont valides ?
            //******** */

            //enregistrement du chat dans la bdd
            const chat: Chat[] = await this.chatService.create(req.body);
            res.status(201).json({
                message: "Chat créé avec succès",
                data: chat,
                date: new Date(),
            });
        } catch (err) {
            //catch les erreurs
        }
    }

    async read(req: Request, res: Response, next: Function) {

        try {       
            
            //utilisateur connecté ?
            //******** */
    
            //est ce que le chat existe ?
            const isChat= await this.chatService.isChat(+req.params.id);
            if(!isChat){
                return res.status(404).json({ erreur: "Chat non trouvé" });
             }
            //le user a il l'autorisation de voir les messages du chat ?
            //ATTENTE PARTIE AUTHENTICATION
            // const hasAccess: boolean = await this.chatService.isUserInChat(user.id, +req.params.id);
            // if (!hasAccess) {
            //     return res.status(403).json({ erreur: "Vous n'avez pas l'autorisation d'accéder à ce chat" });
            // }

            // Récupéreration du  chat par ID dans la bdd
            const chat: Chat = await this.chatService.getById(+req.params.id);
            return res.status(200).json({ data: { chat },date: new Date() });
        } catch (err) {
            return res.status(500).json({ erreur: err.message });
        }
    }
}
