import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export async function jwtCheckRefresh(
  req: Request,
  res: Response,
  next: Function
) {
  try {
    const token = __extractTokenFromHeader(req);

    if (!token) {
      throw new Error("no token");
    }
    const payload = await jwt.verify(token, process.env.REFRESH_SECRET_KEY);
    console.log("teste du payload : " + payload);

    req["user"] = payload;
    // console.log(request.user);
    

    next();
  } catch (error) {
    res.status(401).json(error.message);
  }
}
function __extractTokenFromHeader(req: Request) {
  const [type, token] = req.headers.authorization?.split(" ") ?? [];
  return type === "Bearer" ? token : undefined;
}
