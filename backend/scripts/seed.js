// Adds a few sample students so the app is not empty.  Run with:  npm run db:seed
import { pool } from "../src/config/db.js";

const samples = [
  ["Ananya Rao", "111424205011", "ananya.rao@example.com", "9840012345", "Information Technology", "3rd year"],
  ["Karthik Menon", "111424104022", "karthik.menon@example.com", "9710098765", "Computer Science", "2nd year"],
  ["Meera Iyer", "111424106033", "meera.iyer@example.com", "8825511223", "Electronics and Communication", "4th year"],
  ["Rahul Verma", "111424205044", "rahul.verma@example.com", "9944455667", "Information Technology", "1st year"],
  ["Divya Nair", "111424114055", "divya.nair@example.com", "7010023456", "AI and Data Science", "2nd year"],
];

try {
  // INSERT IGNORE skips rows whose register number or email already exists
  const [result] = await pool.query(
    "INSERT IGNORE INTO students (name, reg_no, email, phone, department, year) VALUES ?",
    [samples]
  );
  console.log(`Added ${result.affectedRows} sample student(s).`);
} catch (err) {
  console.error("Could not add sample students:", err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
