import { pool } from "../config/db.js";
import { validateStudent } from "../utils/validate.js";

// database row (reg_no, created_at) -> JSON the client sees (regNo, createdAt)
function toStudent(row) {
  return {
    id: row.id,
    name: row.name,
    regNo: row.reg_no,
    email: row.email,
    phone: row.phone,
    department: row.department,
    year: row.year,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

async function findById(id) {
  const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [id]);
  return rows[0] || null;
}

// POST /api/students  - register a student
export async function createStudent(req, res, next) {
  try {
    const { errors, values } = validateStudent(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Validation failed.", errors });
    }

    const [result] = await pool.query(
      "INSERT INTO students (name, reg_no, email, phone, department, year) VALUES (?, ?, ?, ?, ?, ?)",
      [values.name, values.regNo, values.email, values.phone, values.department, values.year]
    );

    const created = await findById(result.insertId);
    res.status(201).json({ success: true, message: "Student registered.", data: toStudent(created) });
  } catch (err) {
    next(err);
  }
}

// GET /api/students?search=&department=&page=&limit=  - list, search and filter
export async function getStudents(req, res, next) {
  try {
    const search = String(req.query.search || "").trim();
    const department = String(req.query.department || "").trim();
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const offset = (page - 1) * limit;

    const conditions = [];
    const params = [];
    if (search) {
      conditions.push("(name LIKE ? OR reg_no LIKE ? OR email LIKE ? OR phone LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }
    if (department) {
      conditions.push("department = ?");
      params.push(department);
    }
    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";

    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM students ${where}`, params);
    const [rows] = await pool.query(
      `SELECT * FROM students ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      success: true,
      data: rows.map(toStudent),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/students/:id  - one student
export async function getStudent(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Student id must be a positive number." });

    const student = await findById(id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });

    res.json({ success: true, data: toStudent(student) });
  } catch (err) {
    next(err);
  }
}

// PUT /api/students/:id  - update a student
export async function updateStudent(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Student id must be a positive number." });

    const existing = await findById(id);
    if (!existing) return res.status(404).json({ success: false, message: "Student not found." });

    const { errors, values } = validateStudent(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Validation failed.", errors });
    }

    await pool.query(
      "UPDATE students SET name = ?, reg_no = ?, email = ?, phone = ?, department = ?, year = ? WHERE id = ?",
      [values.name, values.regNo, values.email, values.phone, values.department, values.year, id]
    );

    const updated = await findById(id);
    res.json({ success: true, message: "Student updated.", data: toStudent(updated) });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/students/:id  - delete a student
export async function deleteStudent(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Student id must be a positive number." });

    const [result] = await pool.query("DELETE FROM students WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    res.json({ success: true, message: "Student deleted." });
  } catch (err) {
    next(err);
  }
}
