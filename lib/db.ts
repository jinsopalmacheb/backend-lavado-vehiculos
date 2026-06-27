import { Pool } from "pg";

export const pool = new Pool({
  user: "TU_USUARIO",
  host: "TU_HOST",
  database: "TU_BASE_DATOS",
  password: "TU_PASSWORD",
  port: 5432,
});