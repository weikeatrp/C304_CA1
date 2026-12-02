import { useState } from 'react';
import MatchSuggestions from './MatchSuggestions';
import ClaimForm from './ClaimForm';
import './claims.css';

// Student 3: TODO complete item details and eligibility/contact rules.
// Do not display privateDetails or contact publicly.
export default function ItemDetailModal({ item, reports, setReports, claims, setClaims, user, onSelect, onClose, onClaims }) {
  const [showClaim, setShowClaim] = useState(false);
  const canClaim = item.type === 'Found' && item.status === 'Open' && item.reporterId !== user.id && user.role !== 'Staff';

  return (
    <div className="modal-overlay">
      <section className="modal-panel" role="dialog" aria-modal="true" aria-label="Item details">
        <button onClick={onClose}>Close</button>
        <h2>{item.name}</h2>
        <p>{item.type} · {item.status}</p>
        <p>{item.description}</p>
        <p>Location: {item.location}</p>
        <p>Date: {item.date}</p>
        <MatchSuggestions item={item} reports={reports} onSelect={onSelect} />
        {canClaim && !showClaim && (
          <button onClick={() => setShowClaim(true)}>Claim this item</button>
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
      </section>
    </div>
  );
}
