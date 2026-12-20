import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    setMenuOpen(false);
    navigate("/");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" to="/" aria-label="TraceIt home" onClick={closeMenu}>
          <span className="brand-mark">⌕</span>
          <span>Trace<em>It</em></span>
        </Link>
        <button
          className="mobile-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav className={`main-nav${menuOpen ? " open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/discover" onClick={closeMenu}>Discover</NavLink>
          <NavLink to="/report" onClick={closeMenu}>Report an item</NavLink>
          {user && <NavLink to="/my-reports" onClick={closeMenu}>My reports</NavLink>}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <Link className="nav-user" to="/profile" onClick={closeMenu}>
                <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
                <span className="user-name">{user.name.split(" ")[0]}</span>
              </Link>
              <button className="button button-quiet nav-logout" type="button" onClick={signOut}>Log out</button>
            </>
          ) : (
            <>
              <Link className="button button-quiet" to="/login">Log in</Link>
              <Link className="button button-primary" to="/register">Join the network</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
