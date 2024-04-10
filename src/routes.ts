import { AdController } from "./controllers/AdControllers/AdController";
import { CarpoolingController } from "./controllers/AdControllers/CarpoolingController";
import { OutingController } from "./controllers/AdControllers/OutingController";
import { TutoringController } from "./controllers/AdControllers/TutoringController";


export const Routes = [

    //////////////////////////////AD///////////////////////////////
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
        action: "adDelete",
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
        route: "/carpooling",
        controller: CarpoolingController,
        action: "createCarpooling"
    },
    {
        method: "get",
        route: "/carpooling",
        controller: CarpoolingController,
        action: "getAllCarpoolings"
    },
    {
        method: "delete",
        route: "/ad/carpooling/:id",
        controller: AdController,
        action: "carpoolingAdDelete",
    },

    {
        method: "get",
        route: "/carpooling/:id",
        controller: CarpoolingController,
        action: "findCarpoolingById"
    },

    {
        method: "put",
        route: "/carpooling/:id",
        controller: CarpoolingController,
        action: "carpoolingUpdate"
    },

    //////////////////////////////////////////////////////////////////OUTING//////////////////////////////////////////////

    {
        method: "post",
        route: "/outing",
        controller: OutingController,
        action: "createOuting"
    },

    {
        method: "get",
        route: "/outing",
        controller: OutingController,
        action: "getAllOutings"
    },

    {
        method: "get",
        route: "/outing/:id",
        controller: OutingController,
        action: "findOutingById"
    },

    {
        method: "delete",
        route: "/ad/outing/:id",
        controller: AdController,
        action: "outingAdDelete",
    },
    {
        method: "put",
        route: "/outing/:id",
        controller: OutingController,
        action: "OutingUpdate"
    },

    //////////////////////////////////////////TUTORING/////////////////////////////////////////////

    {
        method: "post",
        route: "/tutoring",
        controller: TutoringController,
        action: "createTutoring"
    },

    {
        method: "get",
        route: "/tutoring",
        controller: TutoringController,
        action: "getAllTutorings"
    },

    {
        method: "get",
        route: "/tutoring/:id",
        controller: TutoringController,
        action: "findTutoringById"
    },

    {
        method: "delete",
        route: "/ad/tutoring/:id",
        controller: AdController,
        action: "tutoringAdDelete"
    },
    {
        method: "put",
        route: "/tutoring/:id",
        controller: TutoringController,
        action: "TutoringUpdate"
    },

]