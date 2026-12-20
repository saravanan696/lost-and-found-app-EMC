import { useMemo, useState } from "react";
import { ItemCard } from "../components/ItemCard";
import { useReports } from "../context/ReportsContext";
import { useItems } from "../hooks/useItems";

export function DiscoverPage() {
  const { reports } = useReports();
  const { items: apiItems, loading, error } = useItems();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const allItems = useMemo(() => [...reports, ...apiItems], [reports, apiItems]);
  const categories = [...new Set(allItems.map((item) => item.category))].sort();
  const filteredItems = allItems.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchesText = !query || [item.name, item.category, item.location, item.description]
      .some((value) => value?.toLowerCase().includes(query));
    return matchesText
      && (type === "all" || item.type === type)
      && (category === "all" || item.category === category);
  });

  return (
    <section className="container">
      <div className="page-header">
        <div className="eyebrow"><span className="eyebrow-dot" /> THE COMMUNITY BOARD</div>
        <h1>Discover items</h1>
        <p>Search local listings and help something find its way back home.</p>
      </div>
      <div className="discover-toolbar">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search items, places, or details..." aria-label="Search listings" />
        </label>
        <select className="select-control" value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by listing type">
          <option value="all">Lost &amp; found</option>
          <option value="lost">Lost items</option>
          <option value="found">Found items</option>
        </select>
        <select className="select-control" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
      <p className="filter-count">{loading ? "Loading sample listings…" : `${filteredItems.length} ${filteredItems.length === 1 ? "listing" : "listings"} to explore`}</p>
      {error && <div className="inline-notice" role="status">ⓘ {error}</div>}
      {loading && reports.length === 0 ? (
        <div className="loading-state"><span className="loading-spinner" /><br />Finding community listings…</div>
      ) : filteredItems.length ? (
        <div className="items-grid">{filteredItems.map((item) => <ItemCard key={item.id} item={item} />)}</div>
      ) : (
        <div className="empty-state"><span className="empty-icon">⌕</span><h2>No matches just yet</h2><p>Try changing your search or filters to see more listings.</p><button className="button button-outline" type="button" onClick={() => { setSearch(""); setType("all"); setCategory("all"); }}>Clear filters</button></div>
      )}
      <div style={{ height: 64 }} />
    </section>
  );
}
