import { useState } from 'react';
import { users, initialReports, initialClaims } from './data/mockData';
import Navbar from './components/Navbar';
import ItemBoard from './components/ItemBoard';
import ReportForm from './components/ReportForm';
import MyReports from './components/MyReports';
import ItemDetailModal from './components/ItemDetailModal';
import ClaimManagement from './components/ClaimManagement';

// Shared state and connect components.
export default function App() {
  const [reports, setReports] = useState(initialReports);
  const [claims, setClaims] = useState(initialClaims);
  const [page, setPage] = useState('browse');
  const [userId, setUserId] = useState('u1');
  const [selectedId, setSelectedId] = useState(null);

  const user = users.find((person) => person.id === userId);
  const selectedItem = reports.find((item) => item.id === selectedId);

  function navigate(nextPage) {
    setSelectedId(null);
    setPage(nextPage);
  }

  function switchUser(id) {
    setUserId(id);
    navigate('browse');
  }

  function closeDetails() {
    setSelectedId(null);
  }

  function resetDemo() {
    if (window.confirm("Reset all demo data?")) {
      setReports(initialReports);
      setClaims(initialClaims);
      setUserId("u1");
      navigate("browse");
    }
  }

  return (
    <div>
      <Navbar
        page={page}
        onNavigate={navigate}
        user={user}
        onUserChange={switchUser}
        reports={reports}
        claims={claims}
      />

      <main className="container">
        {page === 'browse' && (
          <ItemBoard
            reports={reports}
            onSelect={setSelectedId}
            onReport={() => navigate('report')}
          />
        )}

        {page === 'report' && (
          <ReportForm
            reports={reports}
            setReports={setReports}
            user={user}
            onDone={() => navigate('reports')}
          />
        )}

        {page === 'reports' && (
          <MyReports
            reports={reports}
            setReports={setReports}
            claims={claims}
            user={user}
            onSelect={setSelectedId}
            onReport={() => navigate('report')}
          />
        )}

        {page === 'claims' && (
          <ClaimManagement
            reports={reports}
            setReports={setReports}
            claims={claims}
            setClaims={setClaims}
            user={user}
          />
        )}
      </main>

      {selectedItem && (
        <ItemDetailModal
          key={selectedItem.id}
          item={selectedItem}
          reports={reports}
          setReports={setReports}
          claims={claims}
          setClaims={setClaims}
          user={user}
          onSelect={setSelectedId}
          onClose={closeDetails}
          onClaims={() => navigate('claims')}
        />
      )}

      <footer>
        Reclaim · Campus Lost &amp; Found · C304 CA1
        <p>Fictional demo data only.</p>
        <button className="secondary" onClick={resetDemo}>Reset demo</button>
      </footer>
    </div>
  );
}
