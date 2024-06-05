"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Routes = void 0;
var AdController_1 = require("./controllers/AdControllers/AdController");
var CarpoolingController_1 = require("./controllers/AdControllers/CarpoolingController");
var OutingController_1 = require("./controllers/AdControllers/OutingController");
var TutoringController_1 = require("./controllers/AdControllers/TutoringController");
var AuthController_1 = require("./controllers/AuthController/AuthController");
var AssoController_1 = require("./controllers/UserControllers/Asso/AssoController");
var ChatController_1 = require("./controllers/UserControllers/Chat/ChatController");
var MessageController_1 = require("./controllers/UserControllers/Chat/MessageController");
var CommentController_1 = require("./controllers/UserControllers/CommentController");
var UserController_1 = require("./controllers/UserControllers/UserController");
var ParentController_1 = require("./controllers/UserControllers/Parent/ParentController");
var ChildController_1 = require("./controllers/UserControllers/Parent/ChildController");
var SchoolController_1 = require("./controllers/OtherControllers/SchoolController");
var GradeController_1 = require("./controllers/OtherControllers/GradeController");
exports.Routes = [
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
        controller: UserController_1.UserController,
        action: "getById",
    },
    {
        method: "get",
        route: "/api/user/:email",
        controller: UserController_1.UserController,
        action: "getByEmail",
    },
    {
        method: "get",
        route: "/api/user",
        controller: UserController_1.UserController,
        action: "getAllUsers",
    },
    {
        method: "patch",
        route: "/api/user/:id",
        controller: UserController_1.UserController,
        action: "update",
    },
    {
        method: "delete",
        route: "/api/user/:id",
        controller: UserController_1.UserController,
        action: "delete",
    },
    {
        method: "get",
        route: "/api/me",
        controller: UserController_1.UserController,
        action: "me",
    },
    ////////////// ASSO
    {
        method: "post",
        route: "/api/asso",
        controller: AssoController_1.AssociationController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/asso",
        controller: AssoController_1.AssociationController,
        action: "getAll",
    },
    {
        method: "get",
        route: "/api/asso/:id",
        controller: AssoController_1.AssociationController,
        action: "getById",
    },
    {
        method: "put",
        route: "/api/asso/:id",
        controller: AssoController_1.AssociationController,
        action: "update",
    },
    {
        method: "delete",
        route: "/api/asso/:id",
        controller: AssoController_1.AssociationController,
        action: "delete",
    },
    ////////////// SCHOOL
    {
        method: "post",
        route: "/api/school",
        controller: SchoolController_1.SchoolController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/school",
        controller: SchoolController_1.SchoolController,
        action: "getAll",
    },
    {
        method: "put",
        route: "/api/school/:id",
        controller: SchoolController_1.SchoolController,
        action: "update",
    },
    {
        method: "delete",
        route: "/api/school/:id",
        controller: SchoolController_1.SchoolController,
        action: "delete",
    },
    {
        method: "get",
        route: "/api/school/:id",
        controller: SchoolController_1.SchoolController,
        action: "getById",
    },
    ////////////// GRADE
    {
        method: "post",
        route: "/api/grade",
        controller: GradeController_1.GradeController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/grade",
        controller: GradeController_1.GradeController,
        action: "getAll",
    },
    {
        method: "put",
        route: "/api/grade/:id",
        controller: GradeController_1.GradeController,
        action: "update",
    },
    {
        method: "delete",
        route: "/api/grade/:id",
        controller: GradeController_1.GradeController,
        action: "delete",
    },
    {
        method: "get",
        route: "/api/grade/:id",
        controller: GradeController_1.GradeController,
        action: "getById",
    },
    ////////////// CHAT
    {
        method: "post",
        route: "/api/chat",
        controller: ChatController_1.ChatController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/chat/:id",
        controller: ChatController_1.ChatController,
        action: "read",
    },
    {
        method: "get",
        route: "/api/chat",
        controller: ChatController_1.ChatController,
        action: "getAll",
    },
    ////////////// Pour Nats
    {
        method: "get",
        route: "/api/nats/chat",
        controller: ChatController_1.ChatController,
        action: "getAllChatWithNats",
    },
    {
        method: "post",
        route: "/api/nats/chat",
        controller: ChatController_1.ChatController,
        action: "createChatWithNats",
    },
    {
        method: "get",
        route: "/api/nats/chat/:id",
        controller: ChatController_1.ChatController,
        action: "readChat",
    },
    ////////////// MESSAGE
    {
        method: "post",
        route: "/api/message",
        controller: MessageController_1.MessageController,
        action: "create",
    },
    {
        method: "delete",
        route: "/api/message/:id",
        controller: MessageController_1.MessageController,
        action: "delete",
    },
    ////////////// Pour Nats
    {
        method: "get",
        route: "/message/:id",
        controller: MessageController_1.MessageController,
        action: "read",
    },
    {
        method: "post",
        route: "/api/nats/message",
        controller: MessageController_1.MessageController,
        action: "createMessage",
    },
    ////////////// COMMENT
    {
        method: "post",
        route: "/api/comment/:adId",
        controller: CommentController_1.CommentController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/comment/:adId",
        controller: CommentController_1.CommentController,
        action: "findById",
    },
    ////////////// AD
    {
        method: "post",
        route: "/api/ad",
        controller: AdController_1.AdController,
        action: "createAd",
    },
    {
        method: "get",
        route: "/api/ad",
        controller: AdController_1.AdController,
        action: "getAllAds",
    },
    {
        method: "get",
        route: "/api/ad/:id",
        controller: AdController_1.AdController,
        action: "findAdById",
    },
    {
        method: "delete",
        route: "/api/ad/:id",
        controller: AdController_1.AdController,
        action: "adDelete",
    },
    {
        method: "put",
        route: "/api/ad/:id",
        controller: AdController_1.AdController,
        action: "adUpdate",
    },
    ////////////// CARPOOLING
    {
        method: "post",
        route: "/api/carpooling",
        controller: CarpoolingController_1.CarpoolingController,
        action: "createCarpooling",
    },
    {
        method: "get",
        route: "/api/carpooling",
        controller: CarpoolingController_1.CarpoolingController,
        action: "getAllCarpoolings",
    },
    {
        method: "delete",
        route: "/api/ad/carpooling/:id",
        controller: AdController_1.AdController,
        action: "carpoolingAdDelete",
    },
    {
        method: "get",
        route: "/api/carpooling/:id",
        controller: CarpoolingController_1.CarpoolingController,
        action: "findCarpoolingById",
    },
    {
        method: "put",
        route: "/api/carpooling/:id",
        controller: CarpoolingController_1.CarpoolingController,
        action: "carpoolingUpdate",
    },
    ////////////// OUTING
    {
        method: "post",
        route: "/api/outing",
        controller: OutingController_1.OutingController,
        action: "createOuting",
    },
    {
        method: "get",
        route: "/api/outing",
        controller: OutingController_1.OutingController,
        action: "getAllOutings",
    },
    {
        method: "get",
        route: "/api/outing/:id",
        controller: OutingController_1.OutingController,
        action: "findOutingById",
    },
    {
        method: "delete",
        route: "/api/ad/outing/:id",
        controller: OutingController_1.OutingController,
        action: "OutingDelete",
    },
    {
        method: "put",
        route: "/api/outing/:id",
        controller: OutingController_1.OutingController,
        action: "OutingUpdate",
    },
    {
        method: "get",
        route: "/api/myoutings",
        controller: OutingController_1.OutingController,
        action: "getMyOutings",
    },
    ////////////// TUTORING
    {
        method: "post",
        route: "/api/tutoring",
        controller: TutoringController_1.TutoringController,
        action: "createTutoring",
    },
    {
        method: "get",
        route: "/api/tutoring",
        controller: TutoringController_1.TutoringController,
        action: "getAllTutorings",
    },
    {
        method: "get",
        route: "/api/tutoring/:id",
        controller: TutoringController_1.TutoringController,
        action: "findTutoringById",
    },
    {
        method: "delete",
        route: "/api/ad/tutoring/:id",
        controller: AdController_1.AdController,
        action: "tutoringAdDelete",
    },
    {
        method: "put",
        route: "/api/tutoring/:id",
        controller: TutoringController_1.TutoringController,
        action: "TutoringUpdate",
    },
    ////////////// AUTH
    {
        method: "post",
        route: "/auth/signin",
        controller: AuthController_1.AuthController,
        action: "login",
    },
    {
        method: "post",
        route: "/auth/signup",
        controller: AuthController_1.AuthController,
        action: "register",
    },
    {
        method: "get",
        route: "/auth/refreshToken",
        controller: AuthController_1.AuthController,
        action: "refreshToken",
    },
    {
        method: "get",
        route: "/auth/me",
        controller: AuthController_1.AuthController,
        action: "getMe",
    },
    //PREMIER FORMULAIRE PARENT
    {
        method: "post",
        route: "/api/user/parent",
        controller: ParentController_1.ParentController,
        action: "create",
    },
    //MODIFICATION FORMULAIRE PARENT
    {
        method: "put",
        route: "/api/user/parent/:id",
        controller: ParentController_1.ParentController,
        action: "update",
    },
    {
        method: "get",
        route: "/api/user/parent/:id",
        controller: ParentController_1.ParentController,
        action: "getById",
    },
    {
        method: "delete",
        route: "/api/user/parent/:id",
        controller: ParentController_1.ParentController,
        action: "delete",
    },
    //CHILD
    {
        method: "post",
        route: "/api/user/parent/child",
        controller: ChildController_1.ChildController,
        action: "create",
    },
    {
        method: "get",
        route: "/api/user/parent/child/:id",
        controller: ChildController_1.ChildController,
        action: "getAll",
    },
    {
        method: "put",
        route: "/api/user/parent/child/:id",
        controller: ChildController_1.ChildController,
        action: "update",
    },
    {
        method: "delete",
        route: "/api/user/parent/child/:id",
        controller: ChildController_1.ChildController,
        action: "delete",
    },
];
//# sourceMappingURL=routes.js.map