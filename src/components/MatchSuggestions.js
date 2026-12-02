// Student 1: TODO filter opposite-type reports by category, location or colour.
// Use onSelect(matchingItem.id) to open a matching report.
export default function MatchSuggestions({ item, reports, onSelect }) {
  return (
    <div className="panel">
      <h3>Possible matches</h3>
      <p className="todo">Student 1: implement matching for {item.name}.</p>
    </div>
  );
}
