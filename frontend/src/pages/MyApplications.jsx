import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getApiError, getListItems, getMyApplications } from '../services/api.js';

function statusClass(status = '') {
  const value = status.toLowerCase();
  if (['accepted', 'shortlisted', 'interview'].includes(value)) return 'status-positive';
  if (['rejected', 'withdrawn'].includes(value)) return 'status-muted';
  return 'status-pending';
}

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyApplications()
      .then((data) => setApplications(getListItems(data)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page-shell">
      <div className="container py-5">
        <div className="page-heading mb-4">
          <span className="eyebrow">Your job search</span>
          <h1 className="section-title mt-2 mb-2">My applications</h1>
          <p className="text-secondary mb-0">See where each opportunity stands and what you applied for.</p>
        </div>
        {loading && <div className="loading-state"><span className="spinner-border spinner-border-sm text-primary" /> Loading applications…</div>}
        {error && <div className="alert alert-warning" role="alert">{error}</div>}
        {!loading && !error && applications.length === 0 && (
          <div className="empty-state">
            <i className="bi bi-send" />
            <h2 className="h5 mt-3">No applications yet</h2>
            <p className="text-secondary">When you apply for a role, its status will be shown here.</p>
            <Link className="btn btn-primary" to="/jobs">Explore jobs</Link>
          </div>
        )}
        {!loading && !error && applications.length > 0 && (
          <div className="application-list">
            {applications.map((application) => {
              const job = application.job || {};
              const title = job.title || application.job_title || 'Job application';
              const company = job.company_name || job.company || application.company_name || '';
              const status = application.status || 'Pending';
              return (
                <article className="application-row" key={application.id}>
                  <div className="company-mark"><i className="bi bi-buildings" /></div>
                  <div className="application-info">
                    <h2 className="h5 mb-1">{title}</h2>
                    <p className="text-secondary mb-1">{company}{job.location ? ` · ${job.location}` : ''}</p>
                    <span className="small text-secondary">Applied {application.created_at ? new Date(application.created_at).toLocaleDateString() : ''}</span>
                  </div>
                  <span className={`status-pill ${statusClass(status)}`}>{status}</span>
                  {job.id && <Link className="btn btn-outline-primary btn-sm" to={`/jobs/${job.id}`}>View job</Link>}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
