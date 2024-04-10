import jwt from 'jsonwebtoken';
import { Role } from "../../entities/users/user/User";

export class AuthService{

    createToken(data:{id: number, email: string, role: Role}, secret: string, expiration_date: string): string{
        return jwt.sign(data,secret,{expiresIn : expiration_date});
    }
}