import express from "express";
import { Request, Response } from "express";
import dotenv from "dotenv";
import { Routes } from "./routes";
import { AppDataSource } from "./data-source";
import * as bodyParser from "body-parser";
import { jwtCheck } from "./middleware/jwtCheck";
import { jwtCheckRefresh } from "./middleware/jwtCheckRefresh";
import cors from "cors";

const app = express();
app.use(cors());
dotenv.config();
app.use(bodyParser.json());
app.use("/api/*", jwtCheck);
app.use("/auth/refreshToken", jwtCheckRefresh);

AppDataSource.initialize()
    .then(() => {
        console.log("Data Source has been initialized!");
        Routes.forEach((route) => {
            (app as any)[route.method](
                route.route,
                (req: Request, res: Response, next: Function) => {
                    const result = new route.controller()[route.action](
                        req,
                        res,
                        next
                    );
                    if (result instanceof Promise) {
                        result
                            .then((result) => 
                                result !== null && result !== undefined
                                    ? res.send(result)
                                    : undefined
                            )
                            .catch((error) => {
                                res.status(error.statusCode);
                                res.send(error);
                            });
                    } else if (result !== null && result !== undefined) {
                        res.json(result);
                    }
                }
            );
        });
    })
    .catch((err) => {
        console.error("Error during Data Source initialization", err);
    });

app.listen(process.env.PORT);
console.log("express runing on port : ", process.env.PORT);
