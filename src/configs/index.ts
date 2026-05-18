import dotenv from "dotenv";

dotenv.config();

const LOG_FOLDER_PATH: string | undefined = process.env.LOG_FOLDER_PATH;

const DATE_TIME_FORMAT: string | undefined = "YYYY-MM-DD HH:mm:ss";

const DATE_FORMAT: string | undefined = "YYYY-MM-DD";

const DB_URL: string | undefined = process.env.DB_URL;

const DB_NAME: string | undefined = process.env.DB_NAME;

const SQLITE_DB: string | undefined = process.env.SQLITE_DB;

const PORT: string | number | undefined = process.env.PORT;

export {
  LOG_FOLDER_PATH,
  DATE_TIME_FORMAT,
  DATE_FORMAT,
  DB_URL,
  DB_NAME,
  SQLITE_DB,
  PORT
};
