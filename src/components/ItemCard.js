export default function ItemCard({ item, onSelect }) {
  return (
    <div
      className="item-card"
      onClick={() => onSelect(item.id)}
    >
      <h3>{item.name}</h3>

      <p>
        <strong>{item.type}</strong>
      </p>

      <p>{item.category}</p>

      <p>{item.colour}</p>

      <p>{item.location}</p>

      <p>{item.status}</p>
    </div>
  );
}