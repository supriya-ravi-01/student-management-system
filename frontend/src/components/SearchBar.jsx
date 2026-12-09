import { DEPARTMENTS } from "../constants";

export default function SearchBar({ query, onQueryChange, department, onDepartmentChange }) {
  const filtering = query !== "" || department !== "All";

  return (
    <div className="toolbar" role="search">
      <div className="search-box">
        <label htmlFor="search" className="sr-only">Search students</label>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          id="search" type="search" placeholder="Search by name, register number, email or phone"
          value={query} onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <label htmlFor="deptFilter" className="sr-only">Filter by department</label>
      <select id="deptFilter" value={department} onChange={(e) => onDepartmentChange(e.target.value)}>
        <option value="All">All departments</option>
        {DEPARTMENTS.map((d) => (
          <option key={d.name} value={d.name}>{d.name}</option>
        ))}
      </select>

      {filtering && (
        <button
          type="button" className="btn ghost small"
          onClick={() => { onQueryChange(""); onDepartmentChange("All"); }}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
