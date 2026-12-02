// Student 3: TODO build My Claims and Claims to Review sections.
// Use map to update claim/report statuses when approving, rejecting or returning.
// Only the finder or staff can review a claim; show evidence only to relevant demo users.
export default function ClaimManagement({ reports, setReports, claims, setClaims, user }) {
  return (
    <section>
      <h1>Claims</h1>
      <p>Current demo user: {user.name}</p>
      <div className="panel">
        <h3>My claims</h3>
        <p className="todo">Student 3: display claims submitted by this user.</p>
      </div>
      <div className="panel">
        <h3>Claims to review</h3>
        <p className="todo">Student 3: display received claims and implement review and return actions.</p>
      </div>
    </section>
  );
}
