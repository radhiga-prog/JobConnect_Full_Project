import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import {
  getNotifications,
  getListItems,
  markNotificationRead,
} from '../services/api';

function NotificationBell({ isAdmin }) {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationError, setNotificationError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadNotifications() {
      try {
        const response = await getNotifications();

        if (active) {
          setNotifications(getListItems(response));
          setNotificationError('');
        }
      } catch (error) {
        console.error('Notification loading failed:', error);

        if (active) {
          setNotificationError(
            error.response?.data?.detail ||
            error.message ||
            'Unable to load notifications.'
          );
        }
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
    (item) => !item.is_read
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
      console.error('Mark notification read failed:', error);
    }

    setShowNotifications(false);
    navigate(isAdmin ? '/admin/applicants' : '/company/applicants');
  }

  return (
    <div className="notification-wrapper">
      <button
        className="notification-toggle"
        type="button"
        aria-label="Notifications"
        aria-expanded={showNotifications}
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <i className="bi bi-bell" />

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h6>Notifications</h6>
            <span>{unreadCount} unread</span>
          </div>

          {notificationError && (
            <p className="text-danger small p-2">
              {notificationError}
            </p>
          )}

          {notifications.length === 0 && !notificationError ? (
            <p className="notification-empty">
              <i className="bi bi-bell-slash" />
              No notifications yet.
            </p>
          ) : (
            notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                className={`notification-item ${
                  !notification.is_read ? 'unread' : ''
                }`}
                onClick={() => openNotification(notification)}
              >
                <i className="bi bi-bell notification-item-icon" />

                <span>
                  <span className="notification-message">
                    {notification.message}
                  </span>

                  {!notification.is_read && (
                    <span className="notification-new">NEW</span>
                  )}
                </span>
              </button>
            ))
          )}

          <button
            className="notification-view-all"
            type="button"
            onClick={() => {
              setShowNotifications(false);
              navigate(
                isAdmin ? '/admin/applicants' : '/company/applicants'
              );
            }}
          >
            View Applicants
            <i className="bi bi-arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar({ user, onLogout }) {
  const [expanded, setExpanded] = useState(false);

  const isAdmin =
    user?.is_admin === true ||
    user?.role === 'admin';

  const isCompany =
    !isAdmin && (
      user?.is_company === true ||
      user?.role === 'company' ||
      user?.user_type === 'company' ||
      user?.account_type === 'company' ||
      Boolean(user?.company_profile)
    );

  const showAdminBell =
    user?.email?.toLowerCase() === 'radhiga@gmail.com' &&
    isAdmin;

  function closeMenu() {
    setExpanded(false);
  }

  const jobSeekerLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/applications', label: 'My Applications' },
    { to: '/profile', label: 'Profile' },
  ];

  const companyLinks = [
    { to: '/company-dashboard', label: 'Company Dashboard' },
    { to: '/company/post-job', label: 'Post Job' },
    { to: '/company/my-jobs', label: 'My Jobs' },
    { to: '/company/applicants', label: 'Applicants' },
    { to: '/company/profile', label: 'Company Profile' },
  ];

  const activeLinks = user
    ? isAdmin
      ? jobSeekerLinks
      : isCompany
        ? companyLinks
        : jobSeekerLinks
    : [];

  const navClass = ({ isActive }) =>
    `nav-link jc-nav-link ${isActive ? 'active' : ''}`;

  return (
    <nav className="navbar navbar-expand-lg jc-navbar sticky-top">
      <div className="container">

        <Link
          className="navbar-brand jc-brand"
          to="/"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <i className="bi bi-briefcase-fill" />
          </span>
          <span>JobConnect</span>
        </Link>

        <button
          aria-controls="jobconnect-navbar"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          className="navbar-toggler jc-toggler"
          onClick={() => setExpanded(!expanded)}
          type="button"
        >
          <i className={`bi ${expanded ? 'bi-x-lg' : 'bi-list'}`} />
        </button>

        <div
          className={`collapse navbar-collapse ${
            expanded ? 'show' : ''
          }`}
          id="jobconnect-navbar"
        >
          <div className="navbar-nav mx-auto jc-nav-menu">

            <NavLink to="/" end onClick={closeMenu} className={navClass}>
              Home
            </NavLink>

            <NavLink to="/jobs" onClick={closeMenu} className={navClass}>
              Jobs
            </NavLink>

            {activeLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}

            {isAdmin && (
              <NavLink
                to="/admin/applicants"
                onClick={closeMenu}
                className={navClass}
              >
                Admin Applicants
              </NavLink>
            )}
          </div>

          <div className="jc-nav-actions">

            {user ? (
              <>
                {showAdminBell && (
                  <NotificationBell isAdmin={true} />
                )}

                <span className="jc-user-greeting">
                  <i className="bi bi-person-circle" />
                  Hi, {user.username || user.email}
                </span>

                <button
                  className="jc-logout-btn"
                  onClick={() => {
                    closeMenu();
                    onLogout();
                  }}
                  type="button"
                >
                  <i className="bi bi-box-arrow-right me-2" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  className="jc-login-btn"
                  onClick={closeMenu}
                  to="/login"
                >
                  Log in
                </Link>

                <Link
                  className="jc-register-btn"
                  onClick={closeMenu}
                  to="/register"
                >
                  Create account
                  <i className="bi bi-arrow-right ms-2" />
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}