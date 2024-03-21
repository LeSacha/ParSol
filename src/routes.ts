import { AdController } from "./controllers/AdControllers/AdController";
import { CommentController } from "./controllers/UserControllers/CommentController";

export const Routes = [

    //Pour les commentaires

    {
        method: "post",
        route: "/comment/:adId",
        controller: CommentController,
        action: "create",
    },
    {
        method: "get",
        route: "/comment/:adId",
        controller: CommentController,
        action: "findById",
    },

    //Pour les annonces

    {
        method: "post",
        route: "/ad",
        controller: AdController,
        action: "create",
    },

    {
        method: "get",
        route: "/ad/:adId",
        controller: AdController,
        action: "findById",
    },
    
];
