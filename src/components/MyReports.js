import { useState } from 'react';
import ReportForm from '../ReportForm/ReportForm';
import './reports.css';

export default function MyReports({ reports, setReports, claims = [], user, onSelect, onReport }) {
  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  const myReports = reports.filter((item) => item.reporterId === user.id);

  const notify = (text, type = 'success') => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback(null), 4000);
  };

  // Check if the item has any linked claims in shared state
  const hasClaimHistory = (itemId) => {
    return claims.some((claim) => claim.itemId === itemId || claim.reportId === itemId);
  };

  // Handle saving edits from reused ReportForm
  const handleUpdateReport = (updatedData) => {
    setReports((prev) =>
      prev.map((item) =>
        item.id === editingItem.id ? { ...item, ...updatedData } : item
      )
    );
    notify(`Updated "${updatedData.name || editingItem.name}".`);
    setEditingItem(null);
  };

  // Handle marking an open item as recovered/returned
  const handleMarkRecovered = (item) => {
    setReports((prev) =>
      prev.map((r) => (r.id === item.id ? { ...r, status: 'Returned' } : r))
    );
    notify(`"${item.name}" marked as Returned.`);
  };

  // Handle deletion (blocked if returned or has claim history)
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

  // Render ReportForm in edit mode when an item is selected for editing
  if (editingItem) {
    return (
      <section className="my-reports-section">
        <div className="my-reports-header">
          <h1>Edit report</h1>
          <button type="button" className="btn-secondary" onClick={() => setEditingItem(null)}>
            Back to My reports
          </button>
        </div>
        <ReportForm
          initialItem={editingItem}
          onSubmit={handleUpdateReport}
          onCancel={() => setEditingItem(null)}
        />
      </section>
    );
  }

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
