import ItemCard from './ItemCard';
import SearchFilter from './SearchFilter';
import './browse.css';

// Student 1: TODO add useState for filters, filter reports, sort and handle empty results.
export default function ItemBoard({ reports, onSelect, onReport }) {
  return (
    <section>
      <h1>Campus lost &amp; found</h1>
      <p>Browse items reported by students and staff.</p>
      <button onClick={onReport}>Report an item</button>
      <SearchFilter />
      <div className="item-grid">
        {reports.map((item) => (
          <ItemCard key={item.id} item={item} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
