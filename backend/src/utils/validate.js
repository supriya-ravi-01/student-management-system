export const DEPARTMENTS = [
  "Information Technology",
  "Computer Science",
  "AI and Data Science",
  "Electronics and Communication",
  "Electrical and Electronics",
  "Mechanical",
  "Civil",
];

export const YEARS = ["1st year", "2nd year", "3rd year", "4th year"];

// Checks the request body. Returns { errors, values }.
// errors is empty when everything is valid; values holds the cleaned data.
export function validateStudent(body) {
  const errors = {};
  const input = body && typeof body === "object" ? body : {};
  const text = (v) => (typeof v === "string" ? v.trim() : "");

  const name = text(input.name);
  if (!name) errors.name = "Name is required.";
  else if (name.length < 3 || name.length > 100) errors.name = "Name must be 3 to 100 characters.";
  else if (!/^[A-Za-z][A-Za-z .]*$/.test(name)) errors.name = "Name can only contain letters, spaces and dots.";

  const regNo = text(input.regNo).toUpperCase();
  if (!regNo) errors.regNo = "Register number is required.";
  else if (!/^[A-Z0-9]{6,15}$/.test(regNo)) errors.regNo = "Register number must be 6 to 15 letters or digits.";

  const email = text(input.email).toLowerCase();
  if (!email) errors.email = "Email is required.";
  else if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email address.";

  const phone = text(input.phone);
  if (!phone) errors.phone = "Phone number is required.";
  else if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Phone must be a 10-digit number starting with 6, 7, 8 or 9.";

  const department = text(input.department);
  if (!department) errors.department = "Department is required.";
  else if (!DEPARTMENTS.includes(department))
    errors.department = "Department must be one of: " + DEPARTMENTS.join(", ") + ".";

  const year = text(input.year);
  if (!year) errors.year = "Year is required.";
  else if (!YEARS.includes(year)) errors.year = "Year must be one of: " + YEARS.join(", ") + ".";

  return { errors, values: { name, regNo, email, phone, department, year } };
}
