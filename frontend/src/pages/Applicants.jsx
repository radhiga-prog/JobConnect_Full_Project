
import { useEffect, useMemo, useState } from 'react';
import {
  getApplications,
  getListItems,
  getApiError,
  updateApplication,
} from '../services/api.js';

const STATUS_OPTIONS = [
  'pending',
  'reviewed',
  'shortlisted',
  'interview',
  'accepted',
  'rejected',
];

export default function Applicants() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    async function loadApplications() {
      try {
        const data = await getApplications();
        setApplications(getListItems(data));
      } catch (err) {
        setError(getApiError(err));
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();

    return applications.filter((item) =>
      [
        item.user?.username,
        item.user?.email,
        item.job?.title,
        item.job?.company_name,
      ].some((value) => value?.toLowerCase().includes(term))
    );
  }, [applications, search]);

  const count = (status) =>
    applications.filter(
      (item) => item.status?.toLowerCase() === status.toLowerCase()
    ).length;

  async function handleStatusChange(id, newStatus) {
    const previous = applications.find((item) => item.id === id);

    if (!previous || previous.status === newStatus) return;

    try {
      setSavingId(id);
      await updateApplication(id, { status: newStatus });

      setApplications((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status: newStatus } : item
        )
      );
    } catch (err) {
      alert(getApiError(err));
    } finally {
      setSavingId(null);
    }
  }

  const stats = [
    { label: 'Total Applications', value: applications.length, icon: 'bi-people' },
    { label: 'Pending', value: count('pending'), icon: 'bi-hourglass-split' },
    { label: 'Reviewed', value: count('reviewed'), icon: 'bi-eye' },
    { label: 'Shortlisted', value: count('shortlisted'), icon: 'bi-star' },
    { label: 'Interview', value: count('interview'), icon: 'bi-calendar-check' },
    { label: 'Accepted', value: count('accepted'), icon: 'bi-check-circle' },
    { label: 'Rejected', value: count('rejected'), icon: 'bi-x-circle' },
  ];

  if (loading) {
    return (
      <main className="jc-appdash-loading">
        <div className="spinner-border text-primary" />
        <p>Loading applicants...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container jc-appdash-page py-5">
        <div className="jc-appdash-error">
          <i className="bi bi-exclamation-circle" />
          <h3>Could not load applicants</h3>
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="jc-appdash-page">
      <div className="container py-5">

        <section className="jc-appdash-hero">
          <div>
            <span className="jc-appdash-eyebrow">
              <i className="bi bi-stars me-2" />
              CANDIDATE MANAGEMENT
            </span>
            <h1>Applicants Dashboard</h1>
            <p>
              Manage applications, review candidates and track
              every stage of the hiring process.
            </p>
          </div>
          <div className="jc-appdash-hero-icon">
            <i className="bi bi-people-fill" />
          </div>
        </section>

        <div className="jc-appdash-section-heading">
          <div>
            <span>OVERVIEW</span>
            <h2>Application insights</h2>
            <p>Monitor your candidate application activity.</p>
          </div>
        </div>

        <div className="jc-appdash-stats">
          {stats.map((stat, index) => (
            <div className="jc-appdash-stat" key={stat.label}>
              <div className={`jc-appdash-stat-icon jc-appdash-icon-${index}`}>
                <i className={`bi ${stat.icon}`} />
              </div>
              <div className="jc-appdash-stat-info">
                <p>{stat.label}</p>
                <h3>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <section className="jc-appdash-table-card">
          <div className="jc-appdash-table-header">
            <div>
              <span className="jc-appdash-table-eyebrow">CANDIDATE LIST</span>
              <h3>All Applicants</h3>
              <p>Review candidate details and update application status.</p>
            </div>

            <div className="jc-appdash-search">
              <i className="bi bi-search" />
              <input
                type="search"
                placeholder="Search name, email or job..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="jc-appdash-table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Email</th>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="jc-appdash-person">
                        <span className="jc-appdash-avatar">
                          {item.user?.username?.charAt(0)?.toUpperCase() || 'U'}
                        </span>
                        <strong>{item.user?.username || 'Unknown'}</strong>
                      </div>
                    </td>

                    <td>{item.user?.email || '—'}</td>
                    <td>{item.job?.title || '—'}</td>
                    <td>{item.job?.company_name || '—'}</td>

                    <td>
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString()
                        : '—'}
                    </td>

                    <td>
                      <select
                        className={`jc-appdash-status status-${item.status?.toLowerCase()}`}
                        value={item.status}
                        disabled={savingId === item.id}
                        onChange={(event) =>
                          handleStatusChange(item.id, event.target.value)
                        }
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>

                      {savingId === item.id && (
                        <small className="jc-appdash-saving">Saving...</small>
                      )}
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="6" className="jc-appdash-empty">
                      <i className="bi bi-search" />
                      <strong>No applications found</strong>
                      <span>Try another name, email or job title.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="jc-appdash-table-footer">
            Showing <strong>{filtered.length}</strong> of{' '}
            <strong>{applications.length}</strong> applications
          </div>
        </section>
      </div>
    </main>
  );
}
