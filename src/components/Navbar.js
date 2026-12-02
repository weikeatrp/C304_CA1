import { users } from '../data/mockData';
import './claims.css';

// Student 3: starter navigation and demo user switch already work.
// TODO: improve the navbar design and show relevant claim counts.
export default function Navbar({ page, onNavigate, user, onUserChange }) {
  return (
    <header className="navbar">
      <h2>Reclaim.</h2>
      <nav>
        <button className={page === 'browse' ? 'active' : ''} onClick={() => onNavigate('browse')}>Browse</button>
        <button className={page === 'report' ? 'active' : ''} onClick={() => onNavigate('report')}>Report item</button>
        <button className={page === 'reports' ? 'active' : ''} onClick={() => onNavigate('reports')}>My reports</button>
        <button className={page === 'claims' ? 'active' : ''} onClick={() => onNavigate('claims')}>Claims</button>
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
