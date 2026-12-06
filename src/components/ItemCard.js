export default function ItemCard({ item, onSelect }) {
  return (
    <article className="item-card">
      {item.image ? (
        <img className="card-image" src={item.image} alt={item.name} />
      ) : (
        <div className="card-image-placeholder">No Image Available</div>
      )}

      <h3>{item.name}</h3>

      <p><strong>{item.type}</strong></p>
      <p>Category: {item.category}</p>
      <p>Colour: {item.colour}</p>
      <p>Location: {item.location}</p>
      <p>Date: {item.date}</p>

      <p>
        Status: <span className={"status-" + item.status.toLowerCase().replace(/\s+/g, "-")}>{item.status}</span>
      </p>

      <button type="button" className="secondary" onClick={() => onSelect(item.id)}>View Details</button>
    </article>
  );
}