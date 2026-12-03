export default function MatchSuggestions({
  reports
}) {

  const lostItems =
    reports.filter(
      item =>
      item.type === "Lost"
    );

  const foundItems =
    reports.filter(
      item =>
      item.type === "Found"
    );

  const matches = [];

  lostItems.forEach((lost) => {

    foundItems.forEach((found) => {

      let score = 0;
      const reasons = [];

      if (
        lost.category === found.category
      ) {
        score += 40;
        reasons.push(
          "Same category"
        );
      }

      if (
        lost.colour === found.colour
      ) {
        score += 30;
        reasons.push(
          "Same colour"
        );
      }

      if (
        lost.location === found.location
      ) {
        score += 30;
        reasons.push(
          "Same location"
        );
      }

      if (score >= 70) {

        matches.push({
          lost,
          found,
          score,
          reasons
        });

      }

    });

  });

  return (
    <div className="matches">

      <h2>
        Suggested Matches
      </h2>

      {matches.length === 0 ? (

        <p>
          No possible matches found.
        </p>

      ) : (

        matches.map(
          (match, index) => (
            <div
              className="match-card"
              key={index}
            >
              <h4>
                {match.lost.name}
                {" ↔ "}
                {match.found.name}
              </h4>

              <p>
                Match Score:
                {" "}
                {match.score}%
              </p>

              <p>
                {match.reasons.join(
                  ", "
                )}
              </p>
            </div>
          )
        )

      )}
    </div>
  );
}