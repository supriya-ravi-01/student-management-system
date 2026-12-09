import { useEffect, useState } from "react";
import { listStudents, createStudent, updateStudent, deleteStudent } from "./api";
import useDebounce from "./hooks/useDebounce";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import Pagination from "./components/Pagination";
import ConfirmModal from "./components/ConfirmModal";

const PAGE_SIZE = 8;

export default function App() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0); // change it to fetch the list again

  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [message, setMessage] = useState(null); // { text, type: "success" | "error" }

  const debouncedQuery = useDebounce(query, 350);

  // Load students from the backend whenever the search, filter or page changes
  useEffect(() => {
    let ignore = false; // ignore answers that arrive after a newer request was sent
    setLoading(true);
    setLoadError("");

    listStudents({
      search: debouncedQuery.trim(),
      department: department === "All" ? "" : department,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (ignore) return;
        // if the last student on a page was deleted, go back one page
        if (result.data.length === 0 && page > 1) {
          setPage(page - 1);
          return;
        }
        setStudents(result.data);
        setPagination(result.pagination);
      })
      .catch((err) => {
        if (!ignore) setLoadError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [debouncedQuery, department, page, reloadKey]);

  // hide the message after a short time
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  function handleQueryChange(value) {
    setQuery(value);
    setPage(1);
  }

  function handleDepartmentChange(value) {
    setDepartment(value);
    setPage(1);
  }

  async function handleSave(values) {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, values);
        setEditingStudent(null);
        setMessage({ text: values.name + " was updated.", type: "success" });
      } else {
        await createStudent(values);
        setPage(1); // new students appear first
        setMessage({ text: values.name + " was registered.", type: "success" });
      }
      setReloadKey((k) => k + 1);
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message, errors: err.errors };
    }
  }

  function handleEdit(student) {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleConfirmDelete() {
    const student = studentToDelete;
    setStudentToDelete(null);
    try {
      await deleteStudent(student.id);
      if (editingStudent && editingStudent.id === student.id) setEditingStudent(null);
      setMessage({ text: student.name + " was deleted.", type: "success" });
      setReloadKey((k) => k + 1);
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  }

  const hasFilters = query !== "" || department !== "All";

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>Student Registry</h1>
          <p className="sub">Register students, find them fast, and keep their details up to date.</p>
        </div>
        <p className="count" aria-live="polite">
          <strong>{pagination.total}</strong>
          {pagination.total === 1 ? " student" : " students"}
          {hasFilters ? " found" : ""}
        </p>
      </header>

      <main className="layout">
        <StudentForm
          editingStudent={editingStudent}
          onSave={handleSave}
          onCancel={() => setEditingStudent(null)}
        />

        <section aria-label="Registered students">
          <SearchBar
            query={query}
            onQueryChange={handleQueryChange}
            department={department}
            onDepartmentChange={handleDepartmentChange}
          />
          <StudentList
            students={students}
            loading={loading}
            error={loadError}
            hasFilters={hasFilters}
            onRetry={() => setReloadKey((k) => k + 1)}
            onEdit={handleEdit}
            onDelete={setStudentToDelete}
          />
          <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />
        </section>
      </main>

      {studentToDelete && (
        <ConfirmModal
          student={studentToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setStudentToDelete(null)}
        />
      )}

      <div className={"toast " + (message ? "show " + message.type : "")} role="status">
        {message ? message.text : ""}
      </div>
    </div>
  );
}
