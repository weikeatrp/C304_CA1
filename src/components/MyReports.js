import { useState } from "react";
import ReportForm from "./ReportForm";
import "./reports.css";

export default function MyReports({ reports, setReports, claims = [], user, onSelect, onReport }) {
  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const myReports = reports.filter((item) => item.reporterId === user.id);

  function notify(text, type = "success") {
    setFeedback({ text, type });
  }

  function hasClaimHistory(itemId) {
    return claims.some((claim) => claim.reportId === itemId || claim.linkedReportId === itemId);
  }

  function hasActiveClaim(itemId) {
    return claims.some((claim) =>
      (claim.reportId === itemId || claim.linkedReportId === itemId) &&
      (claim.status === "Pending" || claim.status === "Approved")
    );
  }

  function canManage(item) {
    return item.reporterId === user.id && item.status === "Open" && !hasActiveClaim(item.id);
  }

  function canDelete(item) {
    return canManage(item) && !hasClaimHistory(item.id);
  }

  function handleMarkRecovered(item) {
    if (!canManage(item)) {
      notify("Complete active claims through Claim Management.", "error");
      return;
    }

    if (!window.confirm("Confirm that this item has already been recovered or returned outside the app?")) return;

    setReports((prev) =>
      prev.map((report) => report.id === item.id ? { ...report, status: "Returned" } : report)
    );

    setConfirmDeleteId(null);
    notify(`"${item.name}" marked as Returned.`);
  }

  function handleDelete(item) {
    if (!canDelete(item)) {
      notify("This report cannot be deleted because it is resolved or has claim history.", "error");
      setConfirmDeleteId(null);
      return;
    }

    setReports((prev) => prev.filter((report) => report.id !== item.id));
    setConfirmDeleteId(null);
    notify(`Report for "${item.name}" has been deleted.`);
  }

  function handleEdit(item) {
    if (!canManage(item)) {
      notify("This report cannot currently be edited.", "error");
      return;
    }

    setConfirmDeleteId(null);
    setEditingItem(item);
  }

  if (editingItem) {
    const currentItem = reports.find((report) => report.id === editingItem.id);

    if (!currentItem || !canManage(currentItem)) {
      return (
        <section className="my-reports-section">
          <h1>Report unavailable</h1>
          <p>This report cannot currently be edited.</p>
          <button type="button" className="secondary" onClick={() => setEditingItem(null)}>Back to My reports</button>
        </section>
      );
    }

    return (
      <section className="my-reports-section">
        <button type="button" className="secondary" onClick={() => setEditingItem(null)}>Back to My reports</button>

        <ReportForm
          key={currentItem.id}
          reports={reports}
          setReports={setReports}
          claims={claims}
          user={user}
          initialItem={currentItem}
          onDone={() => setEditingItem(null)}
          onSaved={(name) => notify(`Updated "${name}".`)}
        />
      </section>
    );
  }

  return (
    <section className="my-reports-section">
      <div className="my-reports-header">
        <div>
          <h1>My reports</h1>
          <p className="muted">Manage and track your lost and found reports.</p>
        </div>
        <button type="button" className="btn-primary" onClick={onReport}>New report</button>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.type}`} role="status">
          <span>{feedback.text}</span>
          <button type="button" className="secondary" onClick={() => setFeedback(null)} aria-label="Dismiss message">×</button>
        </div>
      )}

      {myReports.length === 0 ? (
        <div className="panel empty-state">
          <p>No reports yet.</p>
          <button type="button" className="btn-primary" onClick={onReport}>Create your first report</button>
        </div>
      ) : (
        <div className="reports-grid">
          {myReports.map((item) => {
            const editable = canManage(item);
            const deletable = canDelete(item);
            const isConfirming = confirmDeleteId === item.id;

            return (
              <article key={item.id} className="panel report-card">
                <div className="report-card-main">
                  {item.image && <img src={item.image} alt={item.name} className="report-card-image" />}

                  <div>
                    <h3>{item.name}</h3>
                    <p className="report-meta">
                      <span className="tag">{item.type}</span>
                      <span className="tag">{item.status}</span>
                    </p>
                    <p><strong>Category:</strong> {item.category}</p>
                    <p><strong>Colour:</strong> {item.colour}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Date:</strong> {item.date}</p>
                  </div>
                </div>

                <div className="report-card-actions">
                  <button type="button" className="secondary" onClick={() => onSelect(item.id)}>View details</button>

                  {editable && (
                    <>
                      <button type="button" className="secondary" onClick={() => handleEdit(item)}>Edit</button>
                      <button type="button" className="btn-recovered" onClick={() => handleMarkRecovered(item)}>Mark recovered</button>
                    </>
                  )}

                  {deletable && (isConfirming ? (
                    <div className="confirm-inline">
                      <span>Delete report?</span>
                      <button type="button" className="btn-danger" onClick={() => handleDelete(item)}>Yes</button>
                      <button type="button" className="secondary" onClick={() => setConfirmDeleteId(null)}>No</button>
                    </div>
                  ) : (
                    <button type="button" className="btn-danger-outline" onClick={() => setConfirmDeleteId(item.id)}>Delete</button>
                  ))}

                  {!editable && (
                    <span className="locked-hint">
                      {item.status === "Returned" ? "Archived report" : "Manage active claim in Claims"}
                    </span>
                  )}

                  {editable && !deletable && <span className="locked-hint">Claim history retained</span>}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}