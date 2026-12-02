// Student 1: TODO improve layout, show image, category and status styling.
export default function ItemCard({ item, onSelect }) {
  return (
    <article className="panel">
      <p>{item.type} · {item.status}</p>
      <h3>{item.name}</h3>
      <p>{item.location} · {item.date}</p>
      <button onClick={() => onSelect(item.id)}>View details</button>
    </article>
  );
}
