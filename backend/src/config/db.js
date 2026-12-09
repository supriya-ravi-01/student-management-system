import "dotenv/config";
import mysql from "mysql2/promise";

// One shared pool of connections to MySQL.
// Set DB_SSL=true in .env when you use a cloud MySQL service that requires SSL.
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "student_db",
  waitForConnections: true,
  connectionLimit: 10,
  ...(process.env.DB_SSL === "true" ? { ssl: { rejectUnauthorized: false } } : {}),
});
