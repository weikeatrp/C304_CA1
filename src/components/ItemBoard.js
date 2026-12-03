import { useState } from "react";

import ItemCard from "./ItemCard";
import SearchFilter from "./SearchFilter";
import MatchSuggestions from "./MatchSuggestions";
import "./browse.css";

import "./browse.css";

export default function ItemBoard({
  reports,
  onSelect
}) {

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [location, setLocation] =
    useState("All");

  const [status, setStatus] =
    useState("All");

  const filteredReports =
    reports.filter((report) => {

      const searchMatch =
        report.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const [sortOrder, setSortOrder] =
        useState("newest");

      const categoryMatch =
        category === "All" ||
        report.category === category;

      const locationMatch =
        location === "All" ||
        report.location === location;

      const statusMatch =
        status === "All" ||
        report.status === status;

      return (
        searchMatch &&
        categoryMatch &&
        locationMatch &&
        statusMatch
      );
    });

  return (
    <div>

      <h2>
        Browse Lost & Found Items
      </h2>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        location={location}
        setLocation={setLocation}
        status={status}
        setStatus={setStatus}
      />

      {filteredReports.length === 0 ? (
        <p>
          No items match your filters.
        </p>
      ) : (
        <div className="item-grid">

          {filteredReports.map(
            (report) => (
              <ItemCard
                key={report.id}
                item={report}
                onSelect={onSelect}
              />
            )
          )}

        </div>
      )}

      <MatchSuggestions
        reports={reports}
      />

    </div>
  );
}