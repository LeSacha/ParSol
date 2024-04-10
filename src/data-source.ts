import { DataSource } from "typeorm"
import dotenv from "dotenv"
dotenv.config()

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "127.0.0.1",
    port: 3306,
    username: "user",
    password: "password",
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
})