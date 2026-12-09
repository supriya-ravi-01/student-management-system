import { useEffect, useState } from "react";
import { DEPARTMENTS, YEARS } from "../constants";
import { validateStudent } from "../utils/validate";

const EMPTY = { name: "", regNo: "", email: "", phone: "", department: "", year: "" };
const ALL_TOUCHED = { name: true, regNo: true, email: true, phone: true, department: true, year: true };

// One label + input + error message
function Field({ id, label, error, children }) {
  return (
    <div className={"field" + (error ? " invalid" : "")}>
      <label htmlFor={id}>{label}</label>
      {children}
      <p className="error" id={id + "-error"} role="alert">
        {error}
      </p>
    </div>
  );
}

// onSave(values) must return a promise of { ok: true } or { ok: false, message, errors }
export default function StudentForm({ editingStudent, onSave, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const isEditing = Boolean(editingStudent);

  // When "Edit" is clicked, fill the form with that student's details.
  useEffect(() => {
    if (editingStudent) {
      const { name, regNo, email, phone, department, year } = editingStudent;
      setValues({ name, regNo, email, phone, department, year });
    } else {
      setValues(EMPTY);
    }
    setTouched({});
    setServerErrors({});
    setFormError("");
  }, [editingStudent]);

  const errors = validateStudent(values);
  // errors sent back by the server (like "already registered") show straight away
  const showError = (field) => serverErrors[field] || (touched[field] ? errors[field] : "");

  function handleChange(e) {
    const { name, value } = e.target;
    const cleaned = name === "phone" ? value.replace(/\D/g, "") : value;
    setValues((prev) => ({ ...prev, [name]: cleaned }));
    setServerErrors((prev) => ({ ...prev, [name]: "" }));
    // dropdowns have no "leave the field" moment, so show their error right away
    if (e.target.tagName === "SELECT") setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;
    setFormError("");

    if (Object.keys(errors).length > 0) {
      setTouched(ALL_TOUCHED); // show every error so the person sees what to fix
      return;
    }

    setSaving(true);
    const result = await onSave({
      name: values.name.trim(),
      regNo: values.regNo.trim().toUpperCase(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      department: values.department,
      year: values.year,
    });
    setSaving(false);

    if (result.ok) {
      setServerErrors({});
      if (!isEditing) {
        setValues(EMPTY);
        setTouched({});
      }
    } else {
      setServerErrors(result.errors || {});
      setFormError(result.message || "Could not save the student.");
    }
  }

  const describe = (field) => (showError(field) ? field + "-error" : undefined);

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? "Edit student" : "Register a student"}</h2>

      <Field id="name" label="Full name" error={showError("name")}>
        <input
          id="name" name="name" type="text" autoComplete="off" placeholder="Priya Sharma"
          value={values.name} onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("name"))} aria-describedby={describe("name")}
        />
      </Field>

      <Field id="regNo" label="Register number" error={showError("regNo")}>
        <input
          id="regNo" name="regNo" type="text" autoComplete="off" placeholder="111424205001"
          value={values.regNo} onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("regNo"))} aria-describedby={describe("regNo")}
        />
      </Field>

      <Field id="email" label="Email" error={showError("email")}>
        <input
          id="email" name="email" type="email" autoComplete="off" placeholder="priya@example.com"
          value={values.email} onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("email"))} aria-describedby={describe("email")}
        />
      </Field>

      <Field id="phone" label="Phone number" error={showError("phone")}>
        <input
          id="phone" name="phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="off"
          placeholder="9876543210"
          value={values.phone} onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("phone"))} aria-describedby={describe("phone")}
        />
      </Field>

      <Field id="department" label="Department" error={showError("department")}>
        <select
          id="department" name="department" value={values.department}
          onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("department"))} aria-describedby={describe("department")}
        >
          <option value="">Choose a department</option>
          {DEPARTMENTS.map((d) => (
            <option key={d.name} value={d.name}>{d.name}</option>
          ))}
        </select>
      </Field>

      <Field id="year" label="Year" error={showError("year")}>
        <select
          id="year" name="year" value={values.year}
          onChange={handleChange} onBlur={handleBlur}
          aria-invalid={Boolean(showError("year"))} aria-describedby={describe("year")}
        >
          <option value="">Choose a year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </Field>

      {formError && <p className="form-error" role="alert">{formError}</p>}

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving..." : isEditing ? "Save changes" : "Register student"}
        </button>
        {isEditing && (
          <button type="button" className="btn ghost" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
