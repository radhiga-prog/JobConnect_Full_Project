
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getApiError,
  getListItems,
  getMyApplications,
  getProfile,
} from '../services/api.js';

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
          pending: applications.filter(
            (application) =>
              application.status?.toLowerCase() === 'pending'
          ).length,
          reviewed: applications.filter((application) =>
            ['reviewed', 'shortlisted', 'interview', 'accepted'].includes(
              application.status?.toLowerCase()
            )
          ).length,
        });
      })
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const displayName =
    profile?.first_name ||
    profile?.username ||
    user?.username ||
    user?.email ||
    'Job seeker';

  return (
    <main className="jc-dashboard-page">
      <div className="container py-5">
        <section className="jc-dashboard-hero">
          <div className="jc-dashboard-hero-content">
            <span className="jc-dashboard-eyebrow">
              <i className="bi bi-stars" /> YOUR CAREER SPACE
            </span>

            <h1>Welcome back, <span>{displayName}!</span></h1>

            <p>
              Your career journey starts here. Track applications,
              manage your profile, and discover new opportunities.
            </p>

            <Link to="/jobs" className="jc-dashboard-explore">
              <i className="bi bi-search me-2" />
              Explore jobs
              <i className="bi bi-arrow-up-right ms-2" />
            </Link>
          </div>

          <div className="jc-dashboard-hero-icon">
            <div className="jc-dashboard-icon-circle">
              <i className="bi bi-person-workspace" />
            </div>
            <span className="jc-dashboard-icon-dot" />
          </div>
        </section>

        {loading && (
          <div className="jc-dashboard-message">
            <span className="spinner-border spinner-border-sm me-2" />
            Loading your dashboard...
          </div>
        )}

        {error && (
          <div className="alert alert-warning mt-4" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="jc-dashboard-section-heading">
              <div>
                <span className="jc-dashboard-section-label">OVERVIEW</span>
                <h2>Your application insights</h2>
                <p>A quick look at your job search progress.</p>
              </div>
              <Link to="/applications" className="jc-dashboard-heading-link">
                View all <i className="bi bi-arrow-right" />
              </Link>
            </div>

            <div className="row g-4 mb-5">
              <div className="col-sm-6 col-xl-4">
                <div className="jc-dashboard-stat">
                  <div className="jc-dashboard-stat-top">
                    <span>Applications sent</span>
                    <span className="jc-dashboard-stat-icon">
                      <i className="bi bi-send" />
                    </span>
                  </div>
                  <strong>{stats.total}</strong>
                  <p>Total applications submitted</p>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="jc-dashboard-stat">
                  <div className="jc-dashboard-stat-top">
                    <span>Awaiting update</span>
                    <span className="jc-dashboard-stat-icon jc-stat-purple">
                      <i className="bi bi-hourglass-split" />
                    </span>
                  </div>
                  <strong>{stats.pending}</strong>
                  <p>Applications waiting for a response</p>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="jc-dashboard-stat">
                  <div className="jc-dashboard-stat-top">
                    <span>In progress</span>
                    <span className="jc-dashboard-stat-icon jc-stat-green">
                      <i className="bi bi-chat-left-text" />
                    </span>
                  </div>
                  <strong>{stats.reviewed}</strong>
                  <p>Applications under consideration</p>
                </div>
              </div>
            </div>

            <div className="jc-dashboard-section-heading">
              <div>
                <span className="jc-dashboard-section-label">YOUR SPACE</span>
                <h2>Manage your career</h2>
                <p>Stay organized and keep your profile updated.</p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-7">
                <section className="jc-dashboard-panel h-100">
                  <div className="jc-dashboard-panel-heading">
                    <div className="jc-dashboard-panel-icon">
                      <i className="bi bi-activity" />
                    </div>
                    <div>
                      <h3>Application activity</h3>
                      <p>Keep track of your latest progress.</p>
                    </div>
                  </div>

                  <div className="jc-dashboard-activity">
                    <strong>{stats.total}</strong>
                    <span>
                      {stats.total === 1
                        ? 'application submitted'
                        : 'applications submitted'}
                    </span>
                  </div>

                  <p className="jc-dashboard-panel-description">
                    {stats.total
                      ? `You have ${stats.total} application${stats.total === 1 ? '' : 's'} on your career journey. Keep checking for updates.`
                      : 'Your applications will appear here after you apply for a role.'}
                  </p>

                  <Link className="jc-dashboard-link" to="/applications">
                    View my applications
                    <i className="bi bi-arrow-right" />
                  </Link>
                </section>
              </div>

              <div className="col-lg-5">
                <section className="jc-dashboard-panel h-100">
                  <div className="jc-dashboard-panel-heading">
                    <div className="jc-dashboard-panel-icon jc-profile-icon">
                      <i className="bi bi-person-vcard" />
                    </div>
                    <div>
                      <h3>Profile snapshot</h3>
                      <p>Make a strong first impression.</p>
                    </div>
                  </div>

                  <div className="jc-dashboard-profile-info">
                    <div className="jc-dashboard-avatar">
                      <i className="bi bi-person-fill" />
                    </div>
                    <div>
                      <strong>
                        {profile?.first_name || profile?.username || displayName}
                      </strong>
                      <p>{profile?.email || user?.email || 'Email not available'}</p>
                    </div>
                  </div>

                  <div className="jc-dashboard-location">
                    <i className="bi bi-geo-alt" />
                    {profile?.location || 'Add your location to your profile'}
                  </div>

                  <Link className="jc-dashboard-link" to="/profile">
                    Edit profile
                    <i className="bi bi-arrow-right" />
                  </Link>
                </section>
              </div>
            </div>

            <section className="jc-dashboard-bottom-cta">
              <div>
                <span>YOUR NEXT OPPORTUNITY</span>
                <h2>Ready for your next career move?</h2>
                <p>Explore opportunities that match your skills and interests.</p>
              </div>
              <Link to="/jobs">
                Find jobs <i className="bi bi-arrow-right ms-2" />
              </Link>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
