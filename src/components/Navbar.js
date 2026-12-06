import { users } from "../data/mockData";
import "./claims.css";

export default function Navbar({ page, onNavigate, user, onUserChange, reports, claims }) {
  const pendingCount = claims.filter((claim) => {
    const item = reports.find((report) => report.id === claim.reportId);

    return item && claim.status === "Pending" &&
      (item.reporterId === user.id || user.role === "Staff");
  }).length;

  const pages = [
    { id: "browse", label: "Browse" },
    { id: "report", label: "Report Item" },
    { id: "reports", label: "My Reports" },
    { id: "claims", label: "Claims" }
  ];

  return (
    <header className="navbar">
      <button type="button" className="brand" onClick={() => onNavigate("browse")}>Reclaim</button>

      <nav>
        {pages.map((link) => (
          <button type="button" key={link.id} className={page === link.id ? "active" : ""} onClick={() => onNavigate(link.id)}>
            {link.label}

            {link.id === "claims" && pendingCount > 0 && (
              <span className="claim-count">{pendingCount}</span>
            )}
          </button>
        ))}
      </nav>

      <label>
        Demo user
        <select value={user.id} onChange={(e) => onUserChange(e.target.value)}>
          {users.map((person) => (
            <option key={person.id} value={person.id}>{person.name}</option>
          ))}
        </select>
      </label>
    </header>
  );
}