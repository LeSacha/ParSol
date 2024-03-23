import { AssociationController } from "./controllers/UserControllers/Asso/AssoController";
import { ChatController } from "./controllers/UserControllers/Chat/ChatController";
import { MessageController } from "./controllers/UserControllers/Chat/MessageController";
import { UserController } from "./controllers/UserControllers/UserController";


export const Routes = [
    //  user 
    {
        method: "post",
        route: "/user",
        controller: UserController,
        action: "create",
    },
    {
        method: "get",
        route: "/user/:id",
        controller: UserController,
        action: "getById",
    },
    {
        method: "patch",
        route: "/user/:id",
        controller: UserController,
        action: "update",
    },
    {
        method: "delete",
        route: "/user/:id",
        controller: UserController,
        action: "delete"
    },

    // association
    {
        method: "post",
        route: "/asso",
        controller: AssociationController,
        action: "create",
    },
    {
        method: "get",
        route: "/asso/:id",
        controller: AssociationController,
        action: "getById",
    },
    {
        method: "put",
        route: "/asso/:id",
        controller: AssociationController,
        action: "update",
    },
    {
        method: "delete",
        route: "/asso/:id",
        controller: AssociationController,
        action: "delete"
    },

    // school

    // grade

    // MESSAGERIE    
        // chat
    {
        method: "post",
        route: "/chat",
        controller: ChatController,
        action: "create",
    },
    {
        method: "get",
        route: "/chat/:id",
        controller: ChatController,
        action: "read",
    },
        // message
    {
        method: "post",
        route: "/message",
        controller: MessageController,
        action: "create",
    },
    {
        method: "delete",
        route: "/message/:id",
        controller: MessageController,
        action: "delete",
    },
];
