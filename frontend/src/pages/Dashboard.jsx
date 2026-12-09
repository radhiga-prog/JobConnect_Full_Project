import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getApiError, getListItems, getMyApplications, getProfile } from '../services/api.js';

const initialStats = { total: 0, pending: 0, reviewed: 0 };

export default function Dashboard({ user }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getProfile(), getMyApplications()])
      .then(([profileData, applicationData]) => {
        const applications = getListItems(applicationData);
        setProfile(profileData.user || profileData);
        setStats({
          total: applications.length,
          pending: applications.filter((application) => application.status?.toLowerCase() === 'pending').length,
          reviewed: applications.filter((application) => ['reviewed', 'shortlisted', 'interview', 'accepted'].includes(application.status?.toLowerCase())).length,
        });
      })
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const displayName = profile?.first_name || profile?.username || user?.username || user?.email || 'Job seeker';

  return (
    <main className="page-shell">
      <div className="container py-5">
        <div className="dashboard-welcome mb-4">
          <div>
            <span className="eyebrow">Your career space</span>
            <h1 className="section-title mt-2 mb-2">Welcome, {displayName}</h1>
            <p className="text-secondary mb-0">Your search, applications, and profile all in one place.</p>
          </div>
          <Link className="btn btn-primary" to="/jobs"><i className="bi bi-search me-2" />Explore jobs</Link>
        </div>

        {loading && <div className="loading-state"><span className="spinner-border spinner-border-sm text-primary" /> Loading dashboard…</div>}
        {error && <div className="alert alert-warning" role="alert">{error}</div>}

        {!loading && !error && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-xl-4">
                <div className="stat-card"><span className="stat-icon"><i className="bi bi-send" /></span><span className="stat-label">Applications sent</span><strong>{stats.total}</strong></div>
              </div>
              <div className="col-sm-6 col-xl-4">
                <div className="stat-card"><span className="stat-icon stat-icon-amber"><i className="bi bi-hourglass-split" /></span><span className="stat-label">Awaiting update</span><strong>{stats.pending}</strong></div>
              </div>
              <div className="col-sm-6 col-xl-4">
                <div className="stat-card"><span className="stat-icon stat-icon-green"><i className="bi bi-chat-left-text" /></span><span className="stat-label">In progress</span><strong>{stats.reviewed}</strong></div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-7">
                <section className="dashboard-panel h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div><h2 className="h5 mb-1">Application activity</h2><p className="small text-secondary mb-0">Keep track of your latest progress.</p></div>
                    <i className="bi bi-activity text-primary fs-4" />
                  </div>
                  <p className="text-secondary mb-0">
                    {stats.total
                      ? `You have ${stats.total} application${stats.total === 1 ? '' : 's'} on your journey.`
                      : 'Your applications will appear here after you apply for a role.'}
                  </p>
                  <Link className="btn btn-link px-0 mt-3" to="/applications">View my applications <i className="bi bi-arrow-right ms-1" /></Link>
                </section>
              </div>
              <div className="col-lg-5">
                <section className="dashboard-panel h-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div><h2 className="h5 mb-1">Profile snapshot</h2><p className="small text-secondary mb-0">Make a strong first impression.</p></div>
                    <i className="bi bi-person-vcard text-primary fs-4" />
                  </div>
                  <p className="mb-1 fw-semibold">{profile?.email || user?.email}</p>
                  <p className="small text-secondary mb-0">{profile?.location || 'Add your location to your profile'}</p>
                  <Link className="btn btn-link px-0 mt-3" to="/profile">Edit profile <i className="bi bi-arrow-right ms-1" /></Link>
                </section>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
