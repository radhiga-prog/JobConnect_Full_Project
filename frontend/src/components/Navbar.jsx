import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/jobs', label: 'Jobs' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar({ user, onLogout }) {
  const [expanded, setExpanded] = useState(false);

  function closeMenu() {
    setExpanded(false);
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary d-flex align-items-center gap-2" to="/" onClick={closeMenu}>
          <span className="brand-mark"><i className="bi bi-briefcase-fill" /></span>
          JobConnect
        </Link>
        <button
          aria-controls="jobconnect-navbar"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          className="navbar-toggler"
          onClick={() => setExpanded(!expanded)}
          type="button"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="jobconnect-navbar">
          <div className="navbar-nav mx-auto gap-lg-2">
            {links.map(({ to, label, end }) => (
              <NavLink
                className={({ isActive }) => `nav-link px-lg-3 ${isActive ? 'active fw-semibold text-primary' : ''}`}
                end={end}
                key={to}
                onClick={closeMenu}
                to={to}
              >
                {label}
              </NavLink>
            ))}
            {user && (
              <>
                <NavLink className="nav-link px-lg-3" onClick={closeMenu} to="/applications">
                  My applications
                </NavLink>
                <NavLink className="nav-link px-lg-3" onClick={closeMenu} to="/profile">
                  Profile
                </NavLink>
              </>
            )}
          </div>
          <div className="d-flex flex-column flex-lg-row gap-2 py-3 py-lg-0">
            {user ? (
              <>
                <span className="navbar-text me-lg-2">Hi, {user.username || user.email}</span>
                <button className="btn btn-outline-primary btn-sm px-3" onClick={onLogout} type="button">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-link text-decoration-none" onClick={closeMenu} to="/login">
                  Log in
                </Link>
                <Link className="btn btn-primary px-4" onClick={closeMenu} to="/register">
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
