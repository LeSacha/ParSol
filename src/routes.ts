import { UserController } from "./controllers/UserControllers/UserController";
import { ParentController } from "./controllers/UserControllers/Parent/ParentController"
import { ChildController } from "./controllers/UserControllers/Parent/ChildController";


export const Routes = [
    /////// exemple user 
    // {
    //     method: "post",
    //     route: "/user",
    //     controller: UserController,
    //     action: "create",
    // },
    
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
