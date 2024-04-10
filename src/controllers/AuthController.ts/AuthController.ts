import { Request, Response } from "express";
import { UserService } from "../../services/Users/UserService";
import { AuthService } from "../../services/AuthServices/AuthService";
import { interfaceForRefresh } from "../UserControllers/UserController";
const bcrypt = require("bcrypt");



export class AuthController {
  private userService = new UserService();
  private authService = new AuthService();

  //reset token with refreshtoken

  async refreshToken(req: interfaceForRefresh, res: Response, next: Function) {

    try {
      const user = await this.userService.getById(req.user.id)

      const token = this.authService.createToken(
        {
          id: user.id,
          email: user.email,
          role: user.role
        },
        process.env.SECRET_KEY,
        process.env.DURATION_TOKEN
      );

      const refreshToken = this.authService.createToken(
        {
          id: user.id,
          email: user.email,
          role: user.role
        },
        process.env.REFRESH_SECRET_KEY,
        process.env.DURATION_REFRESH_TOKEN
      );
      return {user, token, refreshToken}
    } catch (error) {
      
    }
  }

  //register // signup
  async register(req: Request, res: Response, next: Function) {
    try {
      console.log(req.body);
      //Vérifier si le mail existe
      const user = await this.userService.getByEmail(req.body.email);
      if (user) {
        throw new Error("Existe déja");
      }
      //hash mdp
      //stocker user avec mdp hash
      req.body.password = await bcrypt.hash(req.body.password, 10);
      console.log(req.body);
      // create user form
      const new_user = await this.userService.create(req.body);
      //return user
      return { new_user };
    } catch (error) {
      res.status(400).send(error);
    }
  }

  //login
  async login(req: Request, res: Response, next: Function){
    try {
      const user = await this.userService.getByEmail(req.body.email);
      console.log(user);
      
      if (!user) {
        throw new Error("L'utilisateur est introuvable");
      }
      console.log(req.body.password, user.password);
      
      const compare = await bcrypt.compare(req.body.password, user.password);
      if (!compare) {
        throw new Error("Accès refusé!");
      }

      const token = this.authService.createToken(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.SECRET_KEY,
        process.env.DURATION_TOKEN
      );

      const refreshToken = this.authService.createToken(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.REFRESH_SECRET_KEY,
        process.env.DURATION_REFRESH_TOKEN
      );
      return { user, token, refreshToken };
    } catch (error) {
        console.log(error);
        
    }
  }

}
