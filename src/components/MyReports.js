import { useState } from 'react';
import ReportForm from './ReportForm';
import './reports.css';

export default function MyReports({ reports, setReports, claims = [], user, onSelect, onReport }) {
  // STEP 1: Local UI state for tracking which item is being edited, pending delete confirmation, or feedback banner
  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // STEP 2: Filter the shared `reports` array so users only see reports they submitted
  const myReports = reports.filter((item) => item.reporterId === user.id);

  // STEP 3: Helper to display a temporary confirmation banner after edits, status updates, or deletions
  const notify = (text, type = 'success') => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback(null), 4000);
  };

  // STEP 4: Check the shared `claims` array to see if anyone has claimed this item
  const hasClaimHistory = (itemId) => {
    return claims.some((claim) => claim.itemId === itemId || claim.reportId === itemId);
  };

  // STEP 5: Mark an item's status as 'Returned' immutably using `.map()`
  const handleMarkRecovered = (item) => {
    setReports((prev) =>
      prev.map((r) => (r.id === item.id ? { ...r, status: 'Returned' } : r))
    );
    notify(`"${item.name}" marked as Returned.`);
  };

  // STEP 6: Delete an eligible report using `.filter()`, blocking items that are Returned or have claims
  const handleDelete = (item) => {
    if (item.status === 'Returned' || hasClaimHistory(item.id)) {
      notify('Reports with claim history or Returned status cannot be deleted.', 'error');
      setConfirmDeleteId(null);
      return;
    }

    setReports((prev) => prev.filter((r) => r.id !== item.id));
    setConfirmDeleteId(null);
    notify(`Report for "${item.name}" has been deleted.`);
  };

  // STEP 7: When the user clicks Edit, reuse `ReportForm` by passing `initialItem={editingItem}`
  if (editingItem) {
    return (
      <section className="my-reports-section">
        <ReportForm
          reports={reports}
          setReports={setReports}
          user={user}
          initialItem={editingItem}
          onDone={() => {
            notify(`Updated "${editingItem.name}".`);
            setEditingItem(null);
          }}
        />
      </section>
    );
  }

  // STEP 8: Render the user's report list with status badges, edit/recover buttons, and two-step delete confirmation
  return (
    <section className="my-reports-section">
      <div className="my-reports-header">
        <h1>My reports</h1>
        <button type="button" className="btn-primary" onClick={onReport}>
          New report
        </button>
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.type}`} role="status">
          <span>{feedback.text}</span>
          <button type="button" onClick={() => setFeedback(null)} aria-label="Dismiss">
            ✕
          </button>
        </div>
      )}

      {myReports.length === 0 ? (
        <div className="panel empty-state">
          <p>No reports yet.</p>
          <button type="button" className="btn-primary" onClick={onReport}>
            Create your first report
          </button>
        </div>
      ) : (
        <div className="reports-grid">
          {myReports.map((item) => {
            const isReturned = item.status === 'Returned';
            const lockedFromDelete = isReturned || hasClaimHistory(item.id);
            const isConfirming = confirmDeleteId === item.id;

            return (
              <article key={item.id} className="panel report-card">
                <div className="report-card-main">
                  <div>
                    <h3>{item.name}</h3>
                    <p className="report-meta">
                      <span className={`badge type-${item.type}`}>{item.type}</span>
                      {' · '}
                      <span className={`badge status-${item.status.toLowerCase().replace(/\s+/g, '-')}`}>
                        {item.status}
                      </span>
                      {item.date && ` · ${item.date}`}
                      {item.location && ` · ${item.location}`}
                    </p>
                  </div>
                </div>

                <div className="report-card-actions">
                  <button type="button" onClick={() => onSelect(item.id)}>
                    View details
                  </button>

                  {/* Lock editing and marking recovered once status is 'Returned' */}
                  {!isReturned && (
                    <>
                      <button type="button" onClick={() => setEditingItem(item)}>
                        Edit
                      </button>

                      <button
                        type="button"
                        className="btn-recovered"
                        onClick={() => handleMarkRecovered(item)}
                      >
                        Mark recovered
                      </button>
                    </>
                  )}

                  {/* Show lock label if Returned or has claim history; otherwise show two-step delete */}
                  {lockedFromDelete ? (
                    <span
                      className="locked-hint"
                      title={
                        isReturned
                          ? 'Returned reports are archived'
                          : 'Cannot delete reports with existing claim history'
                      }
                    >
                      {isReturned ? 'Archived' : 'Claim active'}
                    </span>
                  ) : isConfirming ? (
                    <span className="confirm-inline">
                      <span>Delete?</span>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => handleDelete(item)}
                      >
                        Yes
                      </button>
                      <button type="button" onClick={() => setConfirmDeleteId(null)}>
                        No
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn-danger-outline"
                      onClick={() => setConfirmDeleteId(item.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
