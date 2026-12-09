// For URLs that do not exist
export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Turns any error into a clean JSON response
export function errorHandler(err, req, res, next) {
  // broken JSON in the request body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Request body is not valid JSON." });
  }

  // MySQL unique key clash (duplicate register number or email)
  if (err.code === "ER_DUP_ENTRY") {
    const field = String(err.sqlMessage).includes("uq_email") ? "email" : "regNo";
    const label = field === "email" ? "email" : "register number";
    return res.status(409).json({
      success: false,
      message: `A student with this ${label} already exists.`,
      errors: { [field]: `This ${label} is already registered.` },
    });
  }

  // MySQL is not reachable or the table is missing
  if (["ECONNREFUSED", "PROTOCOL_CONNECTION_LOST", "ER_ACCESS_DENIED_ERROR", "ER_BAD_DB_ERROR", "ER_NO_SUCH_TABLE"].includes(err.code)) {
    console.error("Database error:", err.code, err.message);
    return res.status(503).json({
      success: false,
      message: "Cannot reach the database. Check that MySQL is running and that you ran npm run db:init.",
    });
  }

  console.error(err);
  res.status(500).json({ success: false, message: "Something went wrong on the server." });
}
