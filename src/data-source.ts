import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT,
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
