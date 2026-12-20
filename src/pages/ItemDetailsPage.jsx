import { Link, useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../components/ItemCard";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportsContext";
import { useItems } from "../hooks/useItems";

export function ItemDetailsPage() {
  const { itemId } = useParams();
  const { reports, dispatch } = useReports();
  const { items: apiItems } = useItems();
  const { user } = useAuth();
  const navigate = useNavigate();
  const item = [...reports, ...apiItems].find((report) => report.id === itemId);
  const isOwner = user && item?.ownerId === user.id;
  const alreadyRequested = item?.claims?.some((claim) => claim.userId === user?.id && claim.status === "pending");

  if (!item) {
    return <div className="container page-empty empty-state"><span className="empty-icon">⌕</span><h1>Listing not found</h1><p>This listing may have been removed or is no longer available.</p><Link className="button button-primary" to="/discover">Back to discover</Link></div>;
  }

  function requestClaim() {
    if (!user) {
      navigate("/login", { state: { from: `/items/${encodeURIComponent(item.id)}` } });
      return;
    }
    dispatch({
      type: "claim",
      reportId: item.id,
      claim: {
        id: `claim-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        message: "I believe this item belongs to me. I can share details to help verify ownership.",
        createdAt: new Date().toISOString(),
        status: "pending",
      },
    });
  }

  return (
    <section className="container">
      <div className="page-header"><Link className="text-link" to="/discover">← Back to listings</Link></div>
      <div className="detail-layout">
        <div className="detail-photo"><img src={item.image} alt={item.name} /></div>
        <article className="detail-info">
          <span className={`badge badge-${item.type}`}>{item.type === "found" ? "Found item" : "Lost item"}</span>
          <h1>{item.name}</h1>
          <div className="item-category">{item.category}</div>
          <p className="detail-description">{item.description}</p>
          <div className="detail-meta-list">
            <div className="detail-meta-row"><span>⌖</span><span><strong>Last seen near</strong>{item.location}</span></div>
            <div className="detail-meta-row"><span>◷</span><span><strong>Date reported</strong>{formatDate(item.date)}</span></div>
            <div className="detail-meta-row"><span>◉</span><span><strong>Listing status</strong>{item.status || "open"}</span></div>
          </div>
          <div className="detail-owner"><span className="avatar">{item.ownerName?.charAt(0).toUpperCase() || "C"}</span><span><strong>{item.ownerName || "Community Member"}</strong><small>Community member</small></span></div>
          {item.type === "found" && item.status !== "claimed" && !isOwner && (
            user
              ? <button className="button button-primary" type="button" onClick={requestClaim} disabled={alreadyRequested}>{alreadyRequested ? "Request sent" : "This could be mine — claim it"}</button>
              : <button className="button button-primary" type="button" onClick={requestClaim}>Log in to submit a claim</button>
          )}
          {isOwner && <div className="inline-notice">This is your listing. You can manage it in <Link className="text-link" to="/my-reports">My reports</Link>.</div>}
          {item.type === "lost" && <div className="inline-notice">This item has been reported lost. If you find it, please reach out through the listing owner.</div>}
          {item.status === "claimed" && <div className="success-alert">This item has been reunited with its owner. Thank you, community!</div>}
        </article>
      </div>
    </section>
  );
}
