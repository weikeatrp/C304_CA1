
import { useState } from "react";

export default function ClaimForm({ item, reports, setReports, claims, setClaims, user, onDone, onCancel }) {
  const [evidence, setEvidence] = useState("");
  const [lastSeen, setLastSeen] = useState("");
  const [linkedReportId, setLinkedReportId] = useState("");
  const [error, setError] = useState("");

  const myLostReports = reports.filter((report) => {
    const hasActiveClaim = claims.some(
      (claim) => claim.linkedReportId === report.id &&
        (claim.status === "Pending" || claim.status === "Approved")
    );

    return (
      report.reporterId === user.id &&
      report.type === "Lost" &&
      report.status === "Open" &&
      report.category === item.category &&
      !hasActiveClaim
    );
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!evidence.trim() || !lastSeen.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const activeClaim = claims.some(
      (claim) => claim.reportId === item.id &&
        (claim.status === "Pending" || claim.status === "Approved")
    );

    if (
      item.type !== "Found" ||
      item.status !== "Open" ||
      item.reporterId === user.id ||
      user.role === "Staff" ||
      activeClaim
    ) {
      setError("This item is not available to claim.");
      return;
    }

    if (linkedReportId && !myLostReports.some((report) => report.id === linkedReportId)) {
      setError("Please select a valid lost report.");
      return;
    }

    const newClaim = {
      id: "c" + Date.now(),
      reportId: item.id,
      claimantId: user.id,
      evidence: evidence.trim(),
      lastSeen: lastSeen.trim(),
      linkedReportId: linkedReportId,
      status: "Pending",
      date: new Date().toLocaleDateString("sv-SE"),
    };

    setClaims([...claims, newClaim]);

    const updatedReports = reports.map((report) => {
      if (report.id === item.id) {
        return { ...report, status: "Pending Claim" };
      }

      return report;
    });

    setReports(updatedReports);
    onDone();
  }

  return (
    <form className="panel claim-form" onSubmit={handleSubmit}>
      <h3>Prove Ownership</h3>
      <p>The finder or campus staff will review your ownership evidence.</p>

      <label>
        Describe a unique feature of the item *
        <textarea
          rows="3"
          value={evidence}
          onChange={(e) => setEvidence(e.target.value)}
          placeholder="Describe any unique markings or features"
          required
        />
      </label>

      <label>
        When and where did you last have the item? *
        <textarea
          rows="2"
          value={lastSeen}
          onChange={(e) => setLastSeen(e.target.value)}
          placeholder="Enter the last known location and time"
          required
        />
      </label>

      <label>
        Link your lost report (optional)
        <select value={linkedReportId} onChange={(e) => setLinkedReportId(e.target.value)}>
          <option value="">No linked report</option>

          {myLostReports.map((report) => (
            <option key={report.id} value={report.id}>{report.name} - {report.date}</option>
          ))}
        </select>
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
      <button type="submit">Submit Claim</button>
    </form>
  );
}
