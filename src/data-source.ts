import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [
    process.env.TYPE_ORM_ENTITIE_1,
    process.env.TYPE_ORM_ENTITIE_2,
    process.env.TYPE_ORM_ENTITIE_3,
    process.env.TYPE_ORM_ENTITIE_4,
  ],
  migrations: [],
  subscribers: [],
});
