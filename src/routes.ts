import { AdController } from "./controllers/AdControllers/AdController";
import { CarpoolingController } from "./controllers/AdControllers/CarpoolingController";
import { OutingController } from "./controllers/AdControllers/OutingController";
import { TutoringController } from "./controllers/AdControllers/TutoringController";
import { AuthController } from "./controllers/AuthController/AuthController";
import { AssociationController } from "./controllers/UserControllers/Asso/AssoController";
import { ChatController } from "./controllers/UserControllers/Chat/ChatController";
import { MessageController } from "./controllers/UserControllers/Chat/MessageController";
import { CommentController } from "./controllers/UserControllers/CommentController";
import { UserController } from "./controllers/UserControllers/UserController";
import { ParentController } from "./controllers/UserControllers/Parent/ParentController";
import { ChildController } from "./controllers/UserControllers/Parent/ChildController";
import { SchoolController } from "./controllers/OtherControllers/SchoolController";
import { GradeController } from "./controllers/OtherControllers/GradeController";

export const Routes = [
  ////////////// USER
  //   {
  //       method: "post",
  //       route: "/user",
  //       controller: UserController,
  //       action: "create",
  //   },
  {
    method: "get",
    route: "/api/user/:id",
    controller: UserController,
    action: "getById",
  },
  {
    method: "get",
    route: "/api/user/:email",
    controller: UserController,
    action: "getByEmail",
  },
  {
    method: "get",
    route: "/api/user",
    controller: UserController,
    action: "getAllUsers",
  },
  {
    method: "patch",
    route: "/api/user/:id",
    controller: UserController,
    action: "update",
  },
  {
    method: "delete",
    route: "/api/user/:id",
    controller: UserController,
    action: "delete",
  },
  {
    method: "get",
    route: "/api/me",
    controller: UserController,
    action: "me",
  },
  ////////////// ASSO
  {
    method: "post",
    route: "/api/asso",
    controller: AssociationController,
    action: "create",
  },
  {
    method: "get",
    route: "/api/asso",
    controller: AssociationController,
    action: "getAll",
  },
  {
    method: "get",
    route: "/api/asso/:id",
    controller: AssociationController,
    action: "getById",
  },
  {
    method: "put",
    route: "/api/asso/:id",
    controller: AssociationController,
    action: "update",
  },
  {
    method: "delete",
    route: "/api/asso/:id",
    controller: AssociationController,
    action: "delete",
  },
  ////////////// SCHOOL
  {
    method: "post",
    route: "/api/school",
    controller: SchoolController,
    action: "create",
  },
  {
    method: "get",
    route: "/api/school",
    controller: SchoolController,
    action: "getAll",
  },
  {
    method: "put",
    route: "/api/school/:id",
    controller: SchoolController,
    action: "update",
  },
  {
    method: "delete",
    route: "/api/school/:id",
    controller: SchoolController,
    action: "delete",
  },
  {
    method: "get",
    route: "/api/school/:id",
    controller: SchoolController,
    action: "getById",
  },

  ////////////// GRADE
  {
    method: "post",
    route: "/api/grade",
    controller: GradeController,
    action: "create",
  },
  {
    method: "get",
    route: "/api/grade",
    controller: GradeController,
    action: "getAll",
  },
  {
    method: "put",
    route: "/api/grade/:id",
    controller: GradeController,
    action: "update",
  },
  {
    method: "delete",
    route: "/api/grade/:id",
    controller: GradeController,
    action: "delete",
  },
  {
    method: "get",
    route: "/api/grade/:id",
    controller: GradeController,
    action: "getById",
  },

  ////////////// CHAT
  {
    method: "post",
    route: "/api/chat",
    controller: ChatController,
    action: "create",
  },
  {
    method: "get",
    route: "/api/chat/:id",
    controller: ChatController,
    action: "read",
  },
  {
    method: "get",
    route: "/api/chat",
    controller: ChatController,
    action: "getAll",
  },

  ////////////// Pour Nats
  {
    method: "get",
    route: "/api/nats/chat",
    controller: ChatController,
    action: "getAllChatWithNats",
  },
  {
    method: "post",
    route: "/api/nats/chat",
    controller: ChatController,
    action: "createChatWithNats",
  },
  {
    method: "get",
    route: "/api/nats/chat/:id",
    controller: ChatController,
    action: "readChat",
  },

  ////////////// MESSAGE
  {
    method: "post",
    route: "/api/message",
    controller: MessageController,
    action: "create",
  },
  {
    method: "delete",
    route: "/api/message/:id",
    controller: MessageController,
    action: "delete",
  },

  ////////////// Pour Nats
  {
    method: "get",
    route: "/message/:id",
    controller: MessageController,
    action: "read",
  },
  {
    method: "post",
    route: "/api/nats/message",
    controller: MessageController,
    action: "createMessage",
  },
  ////////////// COMMENT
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

  ////////////// AD
  {
    method: "post",
    route: "/api/ad",
    controller: AdController,
    action: "createAd",
  },
  {
    method: "get",
    route: "/api/ad",
    controller: AdController,
    action: "getAllAds",
  },
  {
    method: "get",
    route: "/api/ad/:id",
    controller: AdController,
    action: "findAdById",
  },
  {
    method: "delete",
    route: "/api/ad/:id",
    controller: AdController,
    action: "adDelete",
  },
  {
    method: "put",
    route: "/api/ad/:id",
    controller: AdController,
    action: "adUpdate",
  },

  ////////////// CARPOOLING

  {
    method: "post",
    route: "/api/carpooling",
    controller: CarpoolingController,
    action: "createCarpooling",
  },
  {
    method: "get",
    route: "/api/carpooling",
    controller: CarpoolingController,
    action: "getAllCarpoolings",
  },
  {
    method: "delete",
    route: "/api/ad/carpooling/:id",
    controller: AdController,
    action: "carpoolingAdDelete",
  },

  {
    method: "get",
    route: "/api/carpooling/:id",
    controller: CarpoolingController,
    action: "findCarpoolingById",
  },

  {
    method: "put",
    route: "/api/carpooling/:id",
    controller: CarpoolingController,
    action: "carpoolingUpdate",
  },
  ////////////// OUTING

  {
    method: "post",
    route: "/api/outing",
    controller: OutingController,
    action: "createOuting",
  },

  {
    method: "get",
    route: "/api/outing",
    controller: OutingController,
    action: "getAllOutings",
  },

  {
    method: "get",
    route: "/api/outing/:id",
    controller: OutingController,
    action: "findOutingById",
  },

  {
    method: "delete",
    route: "/api/ad/outing/:id",
    controller: OutingController,
    action: "OutingDelete",
  },
  {
    method: "put",
    route: "/api/outing/:id",
    controller: OutingController,
    action: "OutingUpdate",
  },

  {
    method: "get",
    route: "/api/myoutings",
    controller: OutingController,
    action: "getMyOutings",
  },

  ////////////// TUTORING

  {
    method: "post",
    route: "/api/tutoring",
    controller: TutoringController,
    action: "createTutoring",
  },

  {
    method: "get",
    route: "/api/tutoring",
    controller: TutoringController,
    action: "getAllTutorings",
  },

  {
    method: "get",
    route: "/api/tutoring/:id",
    controller: TutoringController,
    action: "findTutoringById",
  },

  {
    method: "delete",
    route: "/api/ad/tutoring/:id",
    controller: AdController,
    action: "tutoringAdDelete",
  },
  {
    method: "put",
    route: "/api/tutoring/:id",
    controller: TutoringController,
    action: "TutoringUpdate",
  },

  ////////////// AUTH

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

  {
    method: "get",
    route: "/auth/me",
    controller: AuthController,
    action: "getMe",
  },
  //PREMIER FORMULAIRE PARENT

  {
    method: "post",
    route: "/api/user/parent",
    controller: ParentController,
    action: "create",
  },

  //MODIFICATION FORMULAIRE PARENT

  {
    method: "put",
    route: "/api/user/parent/:id",
    controller: ParentController,
    action: "update",
  },

  {
    method: "get",
    route: "/api/user/parent/:id",
    controller: ParentController,
    action: "getById",
  },

  {
    method: "delete",
    route: "/api/user/parent/:id",
    controller: ParentController,
    action: "delete",
  },

  //CHILD

  {
    method: "post",
    route: "/api/user/parent/child",
    controller: ChildController,
    action: "create",
  },

  {
    method: "get",
    route: "/api/user/parent/child/:id",
    controller: ChildController,
    action: "getAll",
  },
  {
    method: "put",
    route: "/api/user/parent/child/:id",
    controller: ChildController,
    action: "update",
  },

  {
    method: "delete",
    route: "/api/user/parent/child/:id",
    controller: ChildController,
    action: "delete",
  },
];
