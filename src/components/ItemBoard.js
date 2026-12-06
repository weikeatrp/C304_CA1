
import { useState } from "react";
import ItemCard from "./ItemCard";
import SearchFilter from "./SearchFilter";
import MatchSuggestions from "./MatchSuggestions";
import "./browse.css";

export default function ItemBoard({ reports, onSelect, onReport }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const filteredReports = reports.filter((report) => {
    const keyword = search.toLowerCase().trim();
    const searchMatch = report.name.toLowerCase().includes(keyword) ||
      (report.description || "").toLowerCase().includes(keyword);
    const typeMatch = type === "All" || report.type === type;
    const categoryMatch = category === "All" || report.category === category;
    const locationMatch = location === "All" || report.location === location;
    const statusMatch = status === "All" || report.status === status;

    return searchMatch && typeMatch && categoryMatch && locationMatch && statusMatch;
  }).sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.date) - new Date(a.date);
    }

    return new Date(a.date) - new Date(b.date);
  });

  function resetFilters() {
    setSearch("");
    setType("All");
    setCategory("All");
    setLocation("All");
    setStatus("All");
    setSortOrder("newest");
  }

  return (
    <div className="item-board">
      <div className="browse-header">
        <h2>Browse Lost &amp; Found Items</h2>
        <button type="button" onClick={onReport}>Report Item</button>
      </div>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        category={category}
        setCategory={setCategory}
        location={location}
        setLocation={setLocation}
        status={status}
        setStatus={setStatus}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        resetFilters={resetFilters}
      />

      <p className="results-count">Showing {filteredReports.length} of {reports.length} items</p>

      {filteredReports.length === 0 ? (
        <div className="no-results">
          <p>No items match your filters.</p>
          <button type="button" className="secondary" onClick={resetFilters}>Clear Filters</button>
        </div>
      ) : (
        <div className="item-grid">
          {filteredReports.map((report) => (
            <ItemCard key={report.id} item={report} onSelect={onSelect} />
          ))}
        </div>
      )}

      <MatchSuggestions reports={reports} onSelect={onSelect} />
    </div>
  );
}
