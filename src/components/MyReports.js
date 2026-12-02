import './reports.css';

// Student 2: TODO add edit, delete and mark-recovered actions.
// Reuse ReportForm with initialItem when editing; do not remove reports with claim history.
export default function MyReports({ reports, setReports, claims, user, onSelect, onReport }) {
  const myReports = reports.filter((item) => item.reporterId === user.id);

  return (
    <section>
      <h1>My reports</h1>
      <button onClick={onReport}>New report</button>
      <p className="todo">Student 2: implement report management.</p>
      {myReports.map((item) => (
        <article key={item.id} className="panel">
          <h3>{item.name}</h3>
          <p>{item.type} · {item.status}</p>
          <button onClick={() => onSelect(item.id)}>View details</button>
        </article>
      ))}
      {myReports.length === 0 && <p>No reports yet.</p>}
    </section>
  );
}
