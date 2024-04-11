import { Role } from "./entities/users/user/User"
import { Request, Response } from "express";

export interface RequestwithUser extends Request{
    user: { id: number, email: string, role: Role }
}

export interface interfaceForRefresh extends Request {
    user : {id: number, email: string, role: string}
}