import { GradeController } from "./controllers/OtherControllers/GradeController";
import { SchoolController } from "./controllers/OtherControllers/SchoolController";
import { AssociationController } from "./controllers/UserControllers/Asso/AssoController";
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
        method: "get",
        route: "/user/:email",
        controller: UserController,
        action: "getByEmail",
    },
    {
        method: "get",
        route: "/user",
        controller: UserController,
        action: "getAllUsers",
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
        route: "/asso",
        controller: AssociationController,
        action: "getAll",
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
    {
        method: "post",
        route: "/school",
        controller: SchoolController,
        action: "create"
    },
    {
        method: "get",
        route: "/school",
        controller: SchoolController,
        action: "getAll",
    },
    {
        method: "put",
        route: "/school/:id",
        controller: SchoolController,
        action: "update",
    },
    {
        method: "delete",
        route: "/school/:id",
        controller: SchoolController,
        action: "delete"
    },
    {
        method: "get",
        route: "/school/:id",
        controller: SchoolController,
        action: "getById",
    },

    // grade
    {
        method: "post",
        route: "/grade",
        controller: GradeController,
        action: "create"
    },
    {
        method: "get",
        route: "/grade",
        controller: GradeController,
        action: "getAll",
    },
    {
        method: "put",
        route: "/grade/:id",
        controller: GradeController,
        action: "update",
    },
    {
        method: "delete",
        route: "/grade/:id",
        controller: GradeController,
        action: "delete"
    },
    {
        method: "get",
        route: "/grade/:id",
        controller: GradeController,
        action: "getById",
    }
    
];
