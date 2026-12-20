import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../components/ItemCard";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportsContext";

export function MyReportsPage() {
  const { user } = useAuth();
  const { reports, dispatch } = useReports();
  const [activeTab, setActiveTab] = useState("reports");
  const myReports = reports.filter((report) => report.ownerId === user.id);
  const receivedClaims = useMemo(() => reports.flatMap((report) => (report.claims || [])
    .filter((claim) => report.ownerId === user.id)
    .map((claim) => ({ ...claim, report }))), [reports, user.id]);
  const myClaims = useMemo(() => reports.flatMap((report) => (report.claims || [])
    .filter((claim) => claim.userId === user.id)
    .map((claim) => ({ ...claim, report }))), [reports, user.id]);

  function decideClaim(reportId, claimId, decision) {
    dispatch({ type: "claim-decision", reportId, claimId, decision });
  }

  return (
    <section className="container my-reports-section">
      <div className="page-header">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY ACTIVITY</div>
        <h1>My reports</h1>
        <p>Keep track of your listings and stay in the loop on claim requests.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="My reports sections">
        <button className={`tab${activeTab === "reports" ? " active" : ""}`} type="button" role="tab" aria-selected={activeTab === "reports"} onClick={() => setActiveTab("reports")}>My listings ({myReports.length})</button>
        <button className={`tab${activeTab === "received" ? " active" : ""}`} type="button" role="tab" aria-selected={activeTab === "received"} onClick={() => setActiveTab("received")}>Claim requests ({receivedClaims.filter((claim) => claim.status === "pending").length})</button>
        <button className={`tab${activeTab === "claims" ? " active" : ""}`} type="button" role="tab" aria-selected={activeTab === "claims"} onClick={() => setActiveTab("claims")}>My claims ({myClaims.length})</button>
      </div>
      <div className="content-card">
        {activeTab === "reports" && (myReports.length ? myReports.map((report) => (
          <div className="report-row" key={report.id}>
            <Link className="report-thumb" to={`/items/${encodeURIComponent(report.id)}`}><img src={report.image} alt="" /></Link>
            <div><h3><Link to={`/items/${encodeURIComponent(report.id)}`}>{report.name}</Link></h3><p>{report.type} · {report.location} · {formatDate(report.date)}</p></div>
            <span className={`status-pill ${report.status}`}>{report.status}</span>
          </div>
        )) : (
          <div className="empty-state" style={{ border: 0 }}><span className="empty-icon">＋</span><h2>No listings yet</h2><p>Report a lost or found item to see it here.</p><Link className="button button-primary" to="/report">Create a report</Link></div>
        ))}
        {activeTab === "received" && (receivedClaims.length ? receivedClaims.map((claim) => (
          <div className="claim-row" key={claim.id}>
            <div><strong>{claim.userName} is claiming “{claim.report.name}”</strong><p>{claim.message}</p><p>{new Date(claim.createdAt).toLocaleDateString()}</p></div>
            <div className="claim-actions">
              {claim.status === "pending" ? (
                <>
                  <button className="button button-primary" type="button" onClick={() => decideClaim(claim.report.id, claim.id, "accepted")}>Accept</button>
                  <button className="button button-danger" type="button" onClick={() => decideClaim(claim.report.id, claim.id, "rejected")}>Decline</button>
                </>
              ) : <span className={`status-pill ${claim.status}`}>{claim.status}</span>}
            </div>
          </div>
        )) : <div className="empty-state" style={{ border: 0 }}><span className="empty-icon">♡</span><h2>No claim requests</h2><p>When someone recognizes an item you found, their request will show up here.</p></div>)}
        {activeTab === "claims" && (myClaims.length ? myClaims.map((claim) => (
          <div className="report-row" key={claim.id}>
            <Link className="report-thumb" to={`/items/${encodeURIComponent(claim.report.id)}`}><img src={claim.report.image} alt="" /></Link>
            <div><h3><Link to={`/items/${encodeURIComponent(claim.report.id)}`}>{claim.report.name}</Link></h3><p>Claim request sent to {claim.report.ownerName}</p></div>
            <span className={`status-pill ${claim.status}`}>{claim.status}</span>
          </div>
        )) : <div className="empty-state" style={{ border: 0 }}><span className="empty-icon">⌕</span><h2>No claims sent</h2><p>Find a found item that looks familiar? You can send its owner a claim request.</p><Link className="button button-outline" to="/discover">Discover items</Link></div>)}
      </div>
    </section>
  );
}
