// All talking to the backend happens here.
const BASE_URL = (import.meta.env?.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Check that the backend is running.", 0);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    /* the response had no JSON body */
  }

  if (!response.ok) {
    throw new ApiError(data?.message || "The request failed.", response.status, data?.errors);
  }
  return data;
}

export function listStudents({ search = "", department = "", page = 1, limit = 8 } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (department) params.set("department", department);
  params.set("page", String(page));
  params.set("limit", String(limit));
  return request("/api/students?" + params.toString());
}

export function createStudent(student) {
  return request("/api/students", { method: "POST", body: JSON.stringify(student) });
}

export function updateStudent(id, student) {
  return request("/api/students/" + id, { method: "PUT", body: JSON.stringify(student) });
}

export function deleteStudent(id) {
  return request("/api/students/" + id, { method: "DELETE" });
}
