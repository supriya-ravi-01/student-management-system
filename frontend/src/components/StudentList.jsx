import StudentCard from "./StudentCard";

export default function StudentList({ students, loading, error, hasFilters, onRetry, onEdit, onDelete }) {
  if (error) {
    return (
      <div className="banner" role="alert">
        <div>
          <h3>Could not load students</h3>
          <p>{error}</p>
        </div>
        <button type="button" className="btn ghost small" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  if (loading && students.length === 0) {
    return <div className="empty" role="status"><h3>Loading students...</h3></div>;
  }

  if (students.length === 0) {
    return hasFilters ? (
      <div className="empty">
        <h3>No students match your search</h3>
        <p>Check the spelling, or clear the filters to see everyone.</p>
      </div>
    ) : (
      <div className="empty">
        <h3>No students registered yet</h3>
        <p>Fill in the form to register the first student.</p>
      </div>
    );
  }

  return (
    <div className={"grid" + (loading ? " dim" : "")} aria-busy={loading}>
      {students.map((student) => (
        <StudentCard key={student.id} student={student} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
