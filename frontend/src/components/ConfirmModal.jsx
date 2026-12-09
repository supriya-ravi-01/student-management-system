import { useEffect } from "react";

export default function ConfirmModal({ student, onConfirm, onCancel }) {
  // close with the Escape key
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="backdrop" onClick={onCancel}>
      <div
        className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title">Delete {student.name}?</h2>
        <p>
          This removes register number {student.regNo} from the list. You can't undo this.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onCancel} autoFocus>
            Keep student
          </button>
          <button type="button" className="btn danger" onClick={onConfirm}>
            Delete student
          </button>
        </div>
      </div>
    </div>
  );
}
