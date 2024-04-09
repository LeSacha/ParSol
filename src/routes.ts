import { AdController } from "./controllers/AdControllers/AdController";
import { AuthController } from "./controllers/AuthController.ts/AuthController";
import { AssociationController } from "./controllers/UserControllers/Asso/AssoController";
import { CommentController } from "./controllers/UserControllers/CommentController";
import { UserController } from "./controllers/UserControllers/UserController";

export const Routes = [
  //Pour les commentaires

  {
    method: "post",
    route: "/api/comment/:adId",
    controller: CommentController,
    action: "create",
  },
  {
    method: "get",
    route: "/api/comment/:adId",
    controller: CommentController,
    action: "findById",
  },

  //Pour les annonces

  {
    method: "post",
    route: "/api/ad",
    controller: AdController,
    action: "create",
  },

  {
    method: "get",
    route: "/api/ad/:adId",
    controller: AdController,
    action: "findById",
  },

  {
    method: "delete",
    route: "/api/ad/:id",
    controller: AdController,
    action: "deleteAdComment",
  },
  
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
    action: "delete",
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
    action: "delete",
  },

  //Auth

  {
    method: "post",
    route: "/auth/signin",
    controller: AuthController,
    action: "login",
  },

  {
    method: "post",
    route: "/auth/signup",
    controller: AuthController,
    action: "register",
  },

  {
    method: "get",
    route: "/auth/refreshToken",
    controller: AuthController,
    action: "refreshToken",
  },


];
