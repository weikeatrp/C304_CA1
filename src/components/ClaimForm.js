import { useState } from 'react';

// Student 3: TODO collect evidence and last-seen details, validate the form,
// prevent duplicate/self claims, append a claim and change the item status.
export default function ClaimForm({ item, reports, setReports, claims, setClaims, user, onDone, onCancel }) {
  const [evidence, setEvidence] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: use setClaims and setReports, then call onDone().
  }

  return (
    <form className="panel claim-form" onSubmit={handleSubmit}>
      <h3>Prove ownership</h3>
      <label>
        Describe a unique feature of the item
        <textarea value={evidence} onChange={(e) => setEvidence(e.target.value)} />
      </label>
      <p className="todo">Student 3: complete the claim form and submit logic.</p>
      <button type="button" onClick={onCancel}>Cancel</button>
      <button type="submit" disabled>Submit claim (TODO)</button>
    </form>
  );
}
