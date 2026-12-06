import { categories, locations, statuses } from "../data/mockData";

export default function SearchFilter({ search, setSearch, type, setType, category, setCategory, location, setLocation, status, setStatus, sortOrder, setSortOrder, resetFilters }) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search item..."
        aria-label="Search items"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select aria-label="Report type" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="All">All Types</option>
        <option value="Lost">Lost</option>
        <option value="Found">Found</option>
      </select>

      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <select aria-label="Location" value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="All">All Locations</option>
        {locations.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="All">All Statuses</option>
        {statuses.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <select aria-label="Sort order" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>

      <button type="button" className="secondary" onClick={resetFilters}>Clear Filters</button>
    </div>
  );
}
