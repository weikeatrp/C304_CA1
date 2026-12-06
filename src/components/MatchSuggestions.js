import "./browse.css";

export default function MatchSuggestions({ reports, item, onSelect }) {
  const lostItems = reports.filter((report) => report.type === "Lost" && report.status === "Open");
  const foundItems = reports.filter((report) => report.type === "Found" && report.status === "Open");
  const matches = [];

  lostItems.forEach((lost) => {
    foundItems.forEach((found) => {
      if (item && lost.id !== item.id && found.id !== item.id) return;
      if (lost.category !== found.category) return;

      const dateDifference = (new Date(found.date) - new Date(lost.date)) / (1000 * 60 * 60 * 24);

      if (isNaN(dateDifference) || dateDifference < 0 || dateDifference > 14) return;

      let score = 25;
      const reasons = ["Same category"];
      const lostName = lost.name.toLowerCase().trim();
      const foundName = found.name.toLowerCase().trim();

      if (lostName && foundName && (lostName.includes(foundName) || foundName.includes(lostName))) {
        score += 25;
        reasons.push("Similar item name");
      }

      if (lost.colour && found.colour && lost.colour === found.colour && lost.colour !== "Other") {
        score += 20;
        reasons.push("Same colour");
      }

      if (lost.location && lost.location === found.location && lost.location !== "Other") {
        score += 20;
        reasons.push("Same location");
      }

      if (dateDifference <= 3) {
        score += 10;
        reasons.push("Dates within 3 days");
      }

      if (score >= 70) {
        matches.push({ lost, found, score, reasons });
      }
    });
  });

  matches.sort((a, b) => b.score - a.score);

  return (
    <div className="matches">
      <h2>Suggested Matches</h2>

      {matches.length === 0 ? (
        <p>No possible matches found.</p>
      ) : (
        matches.map((match) => (
          <div className="match-card" key={match.lost.id + "-" + match.found.id}>
            <h4>{match.lost.name} {"↔"} {match.found.name}</h4>
            <p><strong>Match Score: {match.score}%</strong></p>
            <p>{match.reasons.join(", ")}</p>

            <div className="match-actions">
              {(!item || item.id !== match.lost.id) && (
                <button type="button" className="secondary" onClick={() => onSelect(match.lost.id)}>View Lost Item</button>
              )}

              {(!item || item.id !== match.found.id) && (
                <button type="button" className="secondary" onClick={() => onSelect(match.found.id)}>View Found Item</button>
              )}
            </div>
          </div>
        ))
      )}

      {matches.length > 0 && (
        <p className="match-note">Match scores indicate similarity only and do not confirm ownership.</p>
      )}
    </div>
  );
}
