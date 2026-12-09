import { colorFor } from "../constants";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// A student shown like a college ID card. The top band takes the department colour.
export default function StudentCard({ student, onEdit, onDelete }) {
  const { name, regNo, email, phone, department, year } = student;

  return (
    <article className="id-card" style={{ "--c": colorFor(department) }}>
      <div className="id-band">
        <span className="id-slot" aria-hidden="true" />
        <span className="id-year">{year}</span>
      </div>

      <div className="id-body">
        <div className="avatar" aria-hidden="true">{initials(name)}</div>
        <h3>{name}</h3>
        <p className="reg">{regNo}</p>
        <p className="dept">{department}</p>

        <dl className="details">
          <div><dt>Email</dt><dd>{email}</dd></div>
          <div><dt>Phone</dt><dd>{phone}</dd></div>
        </dl>
      </div>

      <div className="id-actions">
        <button type="button" className="btn ghost small" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button type="button" className="btn danger small" onClick={() => onDelete(student)}>
          Delete
        </button>
      </div>
    </article>
  );
}
