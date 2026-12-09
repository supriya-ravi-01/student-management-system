import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./src/config/db.js";
import studentRoutes from "./src/routes/students.js";
import { notFound, errorHandler } from "./src/middleware/errorHandler.js";

const app = express();

// CORS_ORIGIN can hold your website address, e.g. https://my-app.vercel.app (several allowed, comma separated)
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim())
  : true;
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Student Management API is running.",
    endpoints: [
      "GET    /api/health",
      "POST   /api/students",
      "GET    /api/students?search=&department=&page=&limit=",
      "GET    /api/students/:id",
      "PUT    /api/students/:id",
      "DELETE /api/students/:id",
    ],
  });
});

// Checks that the server can talk to MySQL
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", database: "disconnected", message: err.message });
  }
});

app.use("/api/students", studentRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  try {
    await pool.query("SELECT 1");
    console.log("MySQL connected.");
  } catch (err) {
    console.error("MySQL connection failed:", err.message);
    console.error("Check your .env file and make sure MySQL is running.");
  }
});
