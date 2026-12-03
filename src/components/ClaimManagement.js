// Student 3: TODO build My Claims and Claims to Review sections.
// Use map to update claim/report statuses when approving, rejecting or returning.
// Only the finder or staff can review a claim; show evidence only to relevant demo users.


import { users } from "../data/mockData";
import "./claims.css";

export default function ClaimManagement({ reports, setReports, claims, setClaims, user }) {
  const myClaims = claims.filter((claim) => claim.claimantId === user.id);

  const received = claims.filter((claim) => {
    const item = reports.find((report) => report.id === claim.reportId);

    return item && (item.reporterId === user.id || user.role === "Staff");
  });

  const pendingCount = received.filter((claim) => claim.status === "Pending").length;

  function reviewClaim(claim, decision) {
    const item = reports.find((report) => report.id === claim.reportId);

    if (!item || claim.status !== "Pending" || item.status !== "Pending Claim") return;

    if (item.reporterId !== user.id && user.role !== "Staff") return;

    const confirmed = window.confirm(
      decision === "Approved"
        ? "Approve this ownership claim?"
        : "Reject this ownership claim?"
    );

    if (!confirmed) return;

    const updatedClaims = claims.map((current) => {
      if (current.id === claim.id) {
        return { ...current, status: decision };
      }

      return current;
    });

    setClaims(updatedClaims);

    const updatedReports = reports.map((report) => {
      if (report.id === item.id) {
        return { ...report, status: decision === "Approved" ? "Approved" : "Open" };
      }

      return report;
    });

    setReports(updatedReports);
  }

  function confirmReturn(claim) {
    const item = reports.find((report) => report.id === claim.reportId);

    if (!item || claim.status !== "Approved" || item.status !== "Approved") return;

    if (item.reporterId !== user.id && user.role !== "Staff") return;

    const confirmed = window.confirm("Has the item been physically returned to its owner?");

    if (!confirmed) return;

    const updatedClaims = claims.map((current) => {
      if (current.id === claim.id) {
        return { ...current, status: "Returned" };
      }

      return current;
    });

    setClaims(updatedClaims);

    const updatedReports = reports.map((report) => {
      if (report.id === item.id) {
        return { ...report, status: "Returned" };
      }

      if (
        report.id === claim.linkedReportId &&
        report.reporterId === claim.claimantId &&
        report.type === "Lost" &&
        report.status === "Open"
      ) {
        return { ...report, status: "Returned" };
      }

      return report;
    });

    setReports(updatedReports);
  }

  return (
    <section>
      <h1>Claims & Verification</h1>
      <p className="muted">Track ownership requests and arrange item collection.</p>

      <h2>My Claims ({myClaims.length})</h2>

      {myClaims.length === 0 && (
        <div className="panel empty">You have not submitted any claims.</div>
      )}

      {myClaims.map((claim) => {
        const item = reports.find((report) => report.id === claim.reportId);

        if (!item) return null;

        return (
          <article className="panel claim-card" key={claim.id}>
            <h3>
              {item.name} <span className="tag">{claim.status}</span>
            </h3>

            <p>Submitted: {claim.date}</p>
            <p><strong>Your evidence:</strong> {claim.evidence}</p>
            <p><strong>Last seen:</strong> {claim.lastSeen}</p>

            {claim.status === "Pending" && (
              <p className="muted">Awaiting review by the finder or campus staff.</p>
            )}

            {claim.status === "Rejected" && (
              <p className="error">Your ownership claim was not approved.</p>
            )}

            {claim.status === "Approved" && (
              <div className="private-box">
                <strong>Arrange collection:</strong> {item.contact || "Visit the Campus Security desk."}
              </div>
            )}

            {claim.status === "Returned" && <p>Collection confirmed.</p>}
          </article>
        );
      })}

      <h2>Claims to Review ({pendingCount} pending)</h2>

      {received.length === 0 && (
        <div className="panel empty">No received claims yet.</div>
      )}

      {received.map((claim) => {
        const item = reports.find((report) => report.id === claim.reportId);
        const claimant = users.find((person) => person.id === claim.claimantId);

        if (!item) return null;

        return (
          <article className="panel claim-card" key={claim.id}>
            <h3>
              {item.name} <span className="tag">{claim.status}</span>
            </h3>

            <p>Claimant: {claimant ? claimant.name : "Unknown"}</p>
            <p>Submitted: {claim.date}</p>

            <div className="evidence-grid">
              <div className="private-box">
                <strong>Finder's private details</strong>
                <p>{item.privateDetails}</p>
              </div>

              <div className="private-box">
                <strong>Claimant's evidence</strong>
                <p>{claim.evidence}</p>
                <p>Last seen: {claim.lastSeen}</p>
              </div>
            </div>

            {claim.status === "Pending" && (
              <div>
                <p>Compare the details before making a decision.</p>

                <button onClick={() => reviewClaim(claim, "Approved")}>Approve</button>
                <button className="danger" onClick={() => reviewClaim(claim, "Rejected")}>Reject</button>
              </div>
            )}

            {claim.status === "Approved" && (
              <div>
                <p>Collection contact: {item.contact || "Campus Security desk"}</p>
                <button onClick={() => confirmReturn(claim)}>Confirm Item Returned</button>
              </div>
            )}

            {claim.status === "Returned" && <p>Item successfully returned.</p>}
          </article>
        );
      })}
    </section>
  );
}

