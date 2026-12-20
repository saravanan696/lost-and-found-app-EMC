import { Link } from "react-router-dom";
import { ItemCard } from "../components/ItemCard";
import { useReports } from "../context/ReportsContext";

const communityImage = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1100&q=85";

export function HomePage() {
  const { reports } = useReports();
  const recentItems = [...reports]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);
  const resolvedCount = reports.filter((report) => report.status === "claimed" || report.status === "resolved").length + 128;

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> THE LOST &amp; FOUND NETWORK</div>
            <h1>Lost something?<br />Let&apos;s <span>bring it home.</span></h1>
            <p className="hero-copy">
              A good find deserves a happy ending. Connect with your community to reunite people with the things they thought were gone.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/discover">Explore lost &amp; found <span>→</span></Link>
              <Link className="button button-outline" to="/report">＋ Report an item</Link>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span className="avatar">J</span><span className="avatar">M</span><span className="avatar">A</span><span className="avatar">S</span>
              </div>
              <span><strong>Good things happen together.</strong><br />Join your neighbors making a difference.</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-photo">
              <img src={communityImage} alt="Neighbors connecting in their community" />
              <div className="hero-photo-shade" />
            </div>
            <div className="floating-note top">
              <span className="note-icon">🎒</span>
              <span><strong>A backpack was found</strong><small>Prospect Park · 2 hours ago</small></span>
            </div>
            <div className="floating-note bottom">
              <span className="note-icon">✨</span>
              <span><strong>{resolvedCount}+ happy reunions</strong><small>Small things, big smiles</small></span>
            </div>
          </div>
        </div>
      </section>

      <div className="stats-strip">
        <div className="container" style={{ display: "contents" }}>
          <div className="stat"><span className="stat-icon">⌕</span><span><strong>{reports.length + 240}</strong><small>Items reported</small></span></div>
          <div className="stat"><span className="stat-icon">♡</span><span><strong>{resolvedCount}</strong><small>Happy reunions</small></span></div>
          <div className="stat"><span className="stat-icon">♧</span><span><strong>18</strong><small>Neighborhoods connected</small></span></div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div><h2>Recently reported</h2><p>Items your neighbors are looking for right now.</p></div>
            <Link className="text-link" to="/discover">See all listings <span>→</span></Link>
          </div>
          <div className="items-grid">
            {recentItems.map((item) => <ItemCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> HOW IT WORKS</div><h2>Good things find their way.</h2><p>Three simple steps, one community looking out for each other.</p></div>
          </div>
          <div className="steps-grid">
            <article className="step-card"><div className="step-number">01</div><h3>Post what&apos;s missing</h3><p>Share a few details about a lost or found item. Your neighbors can help keep an eye out.</p></article>
            <article className="step-card"><div className="step-number">02</div><h3>Find a possible match</h3><p>Browse local listings and use the details to see if an item could be the one you&apos;re looking for.</p></article>
            <article className="step-card"><div className="step-number">03</div><h3>Make the connection</h3><p>Send a claim request to the finder. Coordinate a safe handoff and celebrate a little reunion.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div><h2>Found something? Be someone&apos;s good news.</h2><p>A quick report could make someone&apos;s whole week.</p></div>
            <Link className="button" to="/report">Share a found item <span>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
