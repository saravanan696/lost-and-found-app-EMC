import { Link } from "react-router-dom";

export function formatDate(date) {
  if (!date) return "Date not provided";
  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function ItemCard({ item }) {
  return (
    <article className="item-card">
      <Link to={`/items/${encodeURIComponent(item.id)}`} aria-label={`View ${item.name}`}>
        <div className="item-image-wrap">
          <img className="item-image" src={item.image} alt={item.name} loading="lazy" />
          <span className={`badge badge-${item.type}`}>{item.type === "found" ? "Found item" : "Lost item"}</span>
        </div>
        <div className="item-content">
          <div className="item-category">{item.category}</div>
          <h3 title={item.name}>{item.name}</h3>
          <div className="item-meta">
            <span>⌖ {item.location}</span>
            <span>◷ {formatDate(item.date)}</span>
          </div>
          <div className="item-card-foot">
            <span>Reported by {item.ownerName}</span>
            <span className="text-link">View details →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
