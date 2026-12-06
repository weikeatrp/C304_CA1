import { useState } from "react";
import MatchSuggestions from "./MatchSuggestions";
import ClaimForm from "./ClaimForm";
import "./claims.css";

export default function ItemDetailModal({ item, reports, setReports, claims, setClaims, user, onSelect, onClose, onClaims }) {
  const [showClaim, setShowClaim] = useState(false);

  const isReviewer = item.reporterId === user.id || user.role === "Staff";

  const hasActiveClaim = claims.some((claim) =>
    claim.reportId === item.id &&
    (claim.status === "Pending" || claim.status === "Approved")
  );

  const canClaim = item.type === "Found" && item.status === "Open" && !isReviewer && !hasActiveClaim;

  const approvedClaim = claims.find((claim) =>
    claim.reportId === item.id &&
    claim.claimantId === user.id &&
    claim.status === "Approved"
  );

  return (
    <div className="modal-overlay" onKeyDown={(e) => {
      if (e.key === "Escape") onClose();
    }}>
      <section className="modal-panel" role="dialog" aria-modal="true" aria-label="Item details">
        <div className="modal-header">
          <h2>{item.name}</h2>
          <button autoFocus className="secondary" onClick={onClose}>Close ×</button>
        </div>

        {item.image && <img className="detail-image" src={item.image} alt={item.name} />}

        <p>
          <span className="tag">{item.type}</span>
          <span className="tag">{item.status}</span>
        </p>

        <p>{item.description}</p>

        <div className="details-grid">
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Colour:</strong> {item.colour}</p>
          <p><strong>Location:</strong> {item.location}</p>
          <p><strong>Date:</strong> {item.date}</p>
        </div>

        {item.type === "Found" && isReviewer && (
          <div className="private-box">
            <strong>Private verification details</strong>
            <p>{item.privateDetails || "Verify ownership in person."}</p>
            <p>Collection contact: {item.contact || "Not provided"}</p>
          </div>
        )}

        {approvedClaim && item.status === "Approved" && (
          <div className="private-box">
            <strong>Collection contact:</strong> {item.contact || "Campus Security desk"}
          </div>
        )}

        {canClaim && !showClaim && (
          <button onClick={() => setShowClaim(true)}>Claim this item</button>
        )}

        {item.type === "Found" && !canClaim && (
          <div>
            <p className="muted">
              {isReviewer ? "Review ownership requests in Claims." : "This item is not currently available to claim."}
            </p>
            <button className="secondary" onClick={onClaims}>Go to Claims</button>
          </div>
        )}

        {canClaim && showClaim && (
          <ClaimForm
            item={item}
            reports={reports}
            setReports={setReports}
            claims={claims}
            setClaims={setClaims}
            user={user}
            onDone={onClaims}
            onCancel={() => setShowClaim(false)}
          />
        )}

        <MatchSuggestions item={item} reports={reports} onSelect={onSelect} />
      </section>
    </div>
  );
}