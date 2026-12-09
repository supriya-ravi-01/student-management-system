// Creates the database and the students table.  Run with:  npm run db:init
import "dotenv/config";
import mysql from "mysql2/promise";

const dbName = process.env.DB_NAME || "student_db";

if (!/^\w+$/.test(dbName)) {
  console.error("DB_NAME can only contain letters, digits and underscores.");
  process.exit(1);
}

try {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
    ...(process.env.DB_SSL === "true" ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  // Cloud MySQL services often create the database for you and do not allow CREATE DATABASE.
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  } catch (err) {
    console.log(`Skipped creating the database (${err.code}). Using the existing one.`);
  }

  await connection.query(`USE \`${dbName}\``);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS students (
      id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
      name        VARCHAR(100) NOT NULL,
      reg_no      VARCHAR(15)  NOT NULL,
      email       VARCHAR(120) NOT NULL,
      phone       CHAR(10)     NOT NULL,
      department  VARCHAR(60)  NOT NULL,
      year        VARCHAR(10)  NOT NULL,
      created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY uq_reg_no (reg_no),
      UNIQUE KEY uq_email (email)
    )
  `);

  await connection.end();
  console.log(`Database "${dbName}" and the students table are ready.`);
} catch (error) {
  console.error("Could not set up the database:", error.message);
  console.error("Check DB_HOST, DB_USER and DB_PASSWORD in your .env file, and that MySQL is running.");
  process.exit(1);
}
