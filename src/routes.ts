import { AdController } from "./controllers/AdControllers/AdController";
import { CarpoolingController } from "./controllers/AdControllers/CarpoolingController";
import { OutingController } from "./controllers/AdControllers/OutingController";
import { TutoringController } from "./controllers/AdControllers/TutoringController";


export const Routes = [

    {
        method: "post",
        route: "/ad",
        controller: AdController,
        action: "createAd"
    },
    {
        method: "get",
        route: "/ad",
        controller: AdController,
        action: "getAllAds"
    },
    {
        method: "get",
        route: "/ad/:id",
        controller: AdController,
        action: "findAdById"
    },

    {
        method: "delete",
        route: "/ad/:id",
        controller: AdController,
        action: "adDelete"
    },
    {
        method: "put",
        route: "/ad/:id",
        controller: AdController,
        action: "adUpdate"
    },

    ///////////////////////////////////////////CARPOOLING/////////////////////////////////////////////

    {
        method: "post",
        route: "/ad",
        controller: CarpoolingController,
        action: "createCarpooling"
    },
    {
        method: "get",
        route: "/ad",
        controller: CarpoolingController,
        action: "getAllCarpoolings"
    },

    {
        method: "get",
        route: "/ad/:id",
        controller: CarpoolingController,
        action: "findCarpoolingById"
    },

    {
        method: "delete",
        route: "/ad/:id",
        controller: CarpoolingController,
        action: "CarpoolingDelete"
    },
    {
        method: "put",
        route: "/ad/:id",
        controller: CarpoolingController,
        action: "CarpoolingUpdate"
    },

    //////////////////////////////////////////////////////////////////OUTING//////////////////////////////////////////////

    {
        method: "post",
        route: "/ad",
        controller: OutingController,
        action: "createOuting"
    },

    {
        method: "get",
        route: "/ad",
        controller: OutingController,
        action: "getAllOutings"
    },

    {
        method: "get",
        route: "/ad/:id",
        controller: OutingController,
        action: "findOutingById"
    },

    {
        method: "delete",
        route: "/ad/:id",
        controller: OutingController,
        action: "OutingDelete"
    },
    {
        method: "put",
        route: "/ad/:id",
        controller: OutingController,
        action: "OutingUpdate"
    },

    //////////////////////////////////////////TUTOTING/////////////////////////////////////////////

    {
        method: "post",
        route: "/ad",
        controller: TutoringController,
        action: "createTutoring"
    },

    {
        method: "get",
        route: "/ad",
        controller: TutoringController,
        action: "getAllTutorings"
    },

    {
        method: "get",
        route: "/ad/:id",
        controller: TutoringController,
        action: "findTutoringById"
    },

    {
        method: "delete",
        route: "/ad/:id",
        controller: TutoringController,
        action: "TutoringDelete"
    },
    {
        method: "put",
        route: "/ad/:id",
        controller: TutoringController,
        action: "TutoringUpdate"
    },

]