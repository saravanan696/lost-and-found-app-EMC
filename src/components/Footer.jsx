import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="footer-brand" to="/">TraceIt · The Lost &amp; Found Network</Link>
        <span>A little kindness goes a long way. © {new Date().getFullYear()} TraceIt</span>
      </div>
    </footer>
  );
}
