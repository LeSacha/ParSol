import { GradeController } from "./controllers/OtherControllers/GradeController";
import { SchoolController } from "./controllers/OtherControllers/SchoolController";
import { AssociationController } from "./controllers/UserControllers/Asso/AssoController";
import { UserController } from "./controllers/UserControllers/UserController";
import { ParentController } from "./controllers/UserControllers/Parent/ParentController";
import { ChildController } from "./controllers/UserControllers/Parent/ChildController";


export const Routes = [
    //  user 
    {
        method: "post",
        route: "/api/user",
        controller: UserController,
        action: "create",
    },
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
        action: "delete"
    },
    // association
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
        action: "delete"
    },

    // school
    {
        method: "post",
        route: "/api/school",
        controller: SchoolController,
        action: "create"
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
        action: "delete"
    },
    {
        method: "get",
        route: "/api/school/:id",
        controller: SchoolController,
        action: "getById",
    },

    // grade
    {
        method: "post",
        route: "/api/grade",
        controller: GradeController,
        action: "create"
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
        action: "delete"
    },
    {
        method: "get",
        route: "/api/grade/:id",
        controller: GradeController,
        action: "getById",
    },
    
    //CRUD AUTHENTIFICATION
    {
        method:"post",
        route : "/user",
        controller: UserController,
        action:"create",
    },

    {
        method:"get",
        route : "/user/:id",
        controller: UserController,
        action:"getbyId",

    },


    {
        method:"patch",
        route:"/user/:id",
        controller: UserController,
        action:"updatePassword",
    },

    {
        method:"delete",
        route:"/user/:id",
        controller: UserController,
        action:"delete",
    },

    //PREMIER FORMULAIRE PARENT

   {
        method:"post",
        route:"/user/parent",
        controller: ParentController,
        action:"create"

    },

    //MODIFICATION FORMULAIRE PARENT

    {
        method:"put",
        route:"/user/parent/:id", 
        controller: ParentController,
        action:"update"
    },
    
    {
        method: "get",
        route:"/user/parent/:id",
        controller: ParentController,
        action:"getById"
    },
    
    {
        method:"delete",
        route:"/user/parent/:id",
        controller: ParentController,
        action:"delete"
    },


    //CHILD 

   
   {
        method:"post",
        route:"/user/parent/child",
        controller: ChildController,
        action:"create"
    },

    {
        method:"get",
        route:"/user/parent/child/:id",
        controller: ChildController,
        action:"getAll"
    },
    {
        method:"put",
        route:"/user/parent/child/:id",
        controller: ChildController,
        action:"update"
    },

    {
        method:"delete",
        route:"/user/parent/child/:id",
        controller:ChildController,
        action:"delete"
    }
    

    
];
