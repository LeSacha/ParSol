import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_Host,
    port: +process.env.DB_Host,
    username: "root",
    password: "root",
    database: "parsol_db",
    synchronize: true,
    logging: false,
    entities: [
        "./src/entities/*{.ts,.js}",
        "./src/entities/*/*{.ts,.js}",
        "./src/entities/*/*/*{.ts,.js}",
        "./src/entities/*/*/*/*{.ts,.js}",
    ],
    migrations: [],
    subscribers: [],
});
