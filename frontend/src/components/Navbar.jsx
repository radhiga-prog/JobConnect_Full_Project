
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  getNotifications,
  getListItems,
  markNotificationRead,
} from '../services/api';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/jobs', label: 'Jobs' },
  { to: '/dashboard', label: 'Dashboard' },
];

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadNotifications() {
      try {
        const response = await getNotifications();
        if (active) {
          setNotifications(getListItems(response));
        }
      } catch (error) {
        console.error('Notification loading failed:', error);
      }
    }

    loadNotifications();

    const interval = setInterval(loadNotifications, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  async function openNotification(notification) {
    try {
      if (!notification.is_read) {
        await markNotificationRead(notification.id);

        setNotifications((previous) =>
          previous.map((item) =>
            item.id === notification.id
              ? { ...item, is_read: true }
              : item
          )
        );
      }
    } catch (error) {
      console.error('Could not mark notification as read:', error);
    }

    setShowNotifications(false);
    navigate('/admin/applicants');
  }

  return (
    <div className="position-relative">
      <button
        className="btn btn-light position-relative"
        type="button"
        onClick={() => setShowNotifications(!showNotifications)}
        aria-label="Notifications"
      >
        <i className="bi bi-bell fs-5" />

        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div
          className="position-absolute end-0 bg-white border rounded shadow p-3 mt-2"
          style={{ width: '320px', zIndex: 1050, maxHeight: '400px', overflowY: 'auto' }}
        >
          <h6 className="fw-bold mb-3">Notifications</h6>

          {notifications.length === 0 ? (
            <p className="text-muted small mb-0">
              No notifications yet.
            </p>
          ) : (
            notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                className={`d-block w-100 text-start border-0 rounded p-2 mb-2 ${
                  notification.is_read ? 'bg-light' : 'bg-primary-subtle'
                }`}
                onClick={() => openNotification(notification)}
              >
                <div className="small fw-semibold">
                  {notification.message}
                </div>
                <small className="text-muted">
                  {new Date(notification.created_at).toLocaleString()}
                </small>
                {!notification.is_read && (
                  <span className="badge bg-primary ms-2">New</span>
                )}
              </button>
            ))
          )}

          <Link
            to="/admin/applicants"
            className="btn btn-outline-primary btn-sm w-100 mt-2"
            onClick={() => setShowNotifications(false)}
          >
            View Applicants
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ user, onLogout }) {
  const [expanded, setExpanded] = useState(false);

  function closeMenu() {
    setExpanded(false);
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
      <div className="container">
        <Link
          className="navbar-brand fw-bold text-primary d-flex align-items-center gap-2"
          to="/"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <i className="bi bi-briefcase-fill" />
          </span>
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

        <div
          className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}
          id="jobconnect-navbar"
        >
          <div className="navbar-nav mx-auto gap-lg-2">
            {links.map(({ to, label, end }) => (
              <NavLink
                className={({ isActive }) =>
                  `nav-link px-lg-3 ${
                    isActive ? 'active fw-semibold text-primary' : ''
                  }`
                }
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
                {user.is_staff && (
                  <NavLink
                    className="nav-link px-lg-3"
                    onClick={closeMenu}
                    to="/admin/applicants"
                  >
                    Applicants
                  </NavLink>
                )}

                <NavLink
                  className="nav-link px-lg-3"
                  onClick={closeMenu}
                  to="/applications"
                >
                  My applications
                </NavLink>

                <NavLink
                  className="nav-link px-lg-3"
                  onClick={closeMenu}
                  to="/profile"
                >
                  Profile
                </NavLink>
              </>
            )}
          </div>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2 py-3 py-lg-0">
            {user ? (
              <>
                {user.is_staff && <NotificationBell />}

                <span className="navbar-text me-lg-2">
                  Hi, {user.username || user.email}
                </span>

                <button
                  className="btn btn-outline-primary btn-sm px-3"
                  onClick={onLogout}
                  type="button"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  className="btn btn-link text-decoration-none"
                  onClick={closeMenu}
                  to="/login"
                >
                  Log in
                </Link>

                <Link
                  className="btn btn-primary px-4"
                  onClick={closeMenu}
                  to="/register"
                >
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
