import {
  categories,
  statuses,
  locations
} from "../data/mockData";

export default function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
  location,
  setLocation,
  status,
  setStatus,
}) {
  return (
    <div className="search-filter">

      <input
        type="text"
        placeholder="Search item..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="All">
          All Categories
        </option>

        {categories.map(cat => (
          <option
            key={cat}
            value={cat}
          >
            {cat}
          </option>
        ))}
      </select>

      <select
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)
        }
      >
        <option value="All">
          All Locations
        </option>

        {locations.map(loc => (
          <option
            key={loc}
            value={loc}
          >
            {loc}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >
        <option value="All">
          All Status
        </option>

        {statuses.map(stat => (
          <option
            key={stat}
            value={stat}
          >
            {stat}
          </option>
        ))}
      </select>

    </div>
  );
}