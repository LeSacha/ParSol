import { Role } from "./entities/users/user/User"
import { Request, Response } from "express";

export interface RequestwithUser extends Request{
    user: { id: number, email: string, role: Role }
}

export interface interfaceForRefresh extends Request {
    user : {id: number, email: string, role: string}
}

export type CarpoolingFilter = { 
    place_departure?: {
      name? : string,
      longitude? : number,
      latitude? : number, 
    };
    place_arrival?: {
      name? : string,
      longitude? : number,
      latitude? : number, 
    };
    departure_time?: Date;
    userAds?: boolean; 
  }

  export type Coordinates = {
    longitude: number,
    latitude: number
}