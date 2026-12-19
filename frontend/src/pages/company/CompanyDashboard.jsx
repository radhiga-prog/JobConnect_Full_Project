
import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getApiError } from '../../services/api.js';

const menuItems = [
  { id: 'dashboard', label: 'Overview', icon: '◫' },
  { id: 'jobs', label: 'Job Dashboard', icon: '▦' },
  { id: 'post', label: 'Post Job', icon: '+' },
  { id: 'myjobs', label: 'My Jobs', icon: '▤' },
  { id: 'applicants', label: 'Applicants', icon: '♙' },
  { id: 'profile', label: 'Company Profile', icon: '◎' },
];

const initialCompany = {
  company_name: '',
  description: '',
  website: '',
  location: '',
  is_approved: false,
};

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [company, setCompany] = useState(initialCompany);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const activeItem = menuItems.find((item) => item.id === activeTab);

  async function loadCompanyProfile() {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { data } = await api.get('/accounts/company/profile/');

      setCompany({
        company_name: data.company_name || '',
        description: data.description || '',
        website: data.website || '',
        location: data.location || '',
        is_approved: data.is_approved || false,
      });

      setLoaded(true);
      setEditing(false);
    } catch (err) {
      setError(getApiError(err));
      setLoaded(false);
    } finally {
      setLoading(false);
    }
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setMessage('');
    setError('');

    if (tab === 'profile') {
      loadCompanyProfile();
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setCompany((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSave(event) {
    event.preventDefault();

    if (!company.company_name.trim()) {
      setError('Company Name is required.');
      return;
    }

    setSaving(true);
    setError('');
    setMessage('');

    try {
      const payload = {
        company_name: company.company_name.trim(),
        description: company.description,
        website: company.website.trim(),
        location: company.location.trim(),
      };

      const { data } = await api.patch(
        '/accounts/company/profile/',
        payload
      );

      setCompany({
        company_name: data.company_name || '',
        description: data.description || '',
        website: data.website || '',
        location: data.location || '',
        is_approved: data.is_approved || false,
      });

      setEditing(false);
      setLoaded(true);
      setMessage('Company profile updated successfully!');
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  }

  function renderPanel(icon, title, description, actions) {
    return (
      <div className="jc-company-panel">
        <div className="jc-company-panel-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="jc-company-actions">{actions}</div>
      </div>
    );
  }

  return (
    <main className="jc-company-page">
      <div className="container py-4 py-lg-5">

        {/* Page Header */}
        <section className="jc-company-hero">
          <div>
            <span className="jc-company-eyebrow">
              EMPLOYER WORKSPACE
            </span>
            <h1>Company Dashboard</h1>
            <p>
              Manage your hiring activities, job openings and company profile.
            </p>
          </div>

          <div className="jc-company-hero-icon">◫</div>
        </section>

        {/* Dashboard Layout */}
        <div className="jc-company-layout">

          {/* Sidebar */}
          <aside className="jc-company-sidebar">
            <div className="jc-company-sidebar-title">
              WORKSPACE MENU
            </div>

            <nav className="jc-company-navigation">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`jc-company-menu ${
                    activeTab === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleTabChange(item.id)}
                >
                  <span className="jc-company-menu-icon">
                    {item.icon}
                  </span>

                  <span>{item.label}</span>

                  {activeTab === item.id && (
                    <span className="jc-company-menu-arrow">›</span>
                  )}
                </button>
              ))}
            </nav>

            <div className="jc-company-sidebar-note">
              <span className="jc-company-note-icon">✦</span>
              <strong>Build your dream team</strong>
              <p>
                Find talented people and grow your company with JobConnect.
              </p>
            </div>
          </aside>

          {/* Main Content */}
          <section className="jc-company-content">

            <div className="jc-company-section-heading">
              <div>
                <span className="jc-company-eyebrow">
                  COMPANY WORKSPACE
                </span>
                <h2>{activeItem?.label}</h2>
              </div>

              <span
                className={`jc-company-status ${
                  company.is_approved ? 'approved' : 'pending'
                }`}
              >
                {company.is_approved
                  ? '✓ Approved'
                  : '● Employer Portal'}
              </span>
            </div>

            {/* Overview */}
            {activeTab === 'dashboard' && (
              <div className="jc-company-overview">

                <div className="jc-company-welcome">
                  <div>
                    <span className="jc-company-welcome-label">
                      WELCOME BACK
                    </span>
                    <h3>Welcome to your workspace!</h3>
                    <p>
                      Your hiring workspace is ready. Manage job posts,
                      review applicants and update your company details.
                    </p>
                  </div>
                  <span className="jc-company-welcome-icon">✦</span>
                </div>

                <div className="jc-company-card-grid">

                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon">▦</span>
                    <h3>Job Management</h3>
                    <p>
                      Create, view and manage your company job opportunities.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleTabChange('jobs')}
                    >
                      View Jobs <span>→</span>
                    </button>
                  </article>

                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon purple">♙</span>
                    <h3>Applicants</h3>
                    <p>
                      Review applications and connect with potential candidates.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleTabChange('applicants')}
                    >
                      View Applicants <span>→</span>
                    </button>
                  </article>

                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon">◎</span>
                    <h3>Company Profile</h3>
                    <p>
                      Keep your company information accurate and updated.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleTabChange('profile')}
                    >
                      View Profile <span>→</span>
                    </button>
                  </article>

                </div>
              </div>
            )}

            {/* Job Dashboard */}
            {activeTab === 'jobs' && (
              renderPanel(
                '▦',
                'Manage Job Opportunities',
                'View your existing job posts or create a new opportunity.',
                <>
                  <Link
                    to="/company/my-jobs"
                    className="jc-company-primary-btn"
                  >
                    My Jobs →
                  </Link>

                  <Link
                    to="/company/post-job"
                    className="jc-company-secondary-btn"
                  >
                    + Post New Job
                  </Link>
                </>
              )
            )}

            {/* Post Job */}
            {activeTab === 'post' && (
              renderPanel(
                '+',
                'Create a Job Opportunity',
                'Publish a new opening and connect with potential candidates.',
                <Link
                  to="/company/post-job"
                  className="jc-company-primary-btn"
                >
                  Open Post Job Form →
                </Link>
              )
            )}

            {/* My Jobs */}
            {activeTab === 'myjobs' && (
              renderPanel(
                '▤',
                'Your Posted Jobs',
                'Review and manage the job opportunities posted by your company.',
                <Link
                  to="/company/my-jobs"
                  className="jc-company-primary-btn"
                >
                  Manage Jobs →
                </Link>
              )
            )}

            {/* Applicants */}
            {activeTab === 'applicants' && (
              renderPanel(
                '♙',
                'Applicant Management',
                'Review applications and manage candidates for your jobs.',
                <Link
                  to="/company/applicants"
                  className="jc-company-primary-btn"
                >
                  View Applicants →
                </Link>
              )
            )}

            {/* Company Profile */}
            {activeTab === 'profile' && (
              <div className="jc-company-profile">

                <div className="jc-company-profile-heading">
                  <div>
                    <h3>Company Information</h3>
                    <p>
                      Manage your public company details and information.
                    </p>
                  </div>

                  {!editing && loaded && (
                    <button
                      type="button"
                      className="jc-company-secondary-btn"
                      onClick={() => {
                        setEditing(true);
                        setMessage('');
                        setError('');
                      }}
                    >
                      ✎ Edit Profile
                    </button>
                  )}
                </div>

                {loading && (
                  <p className="jc-company-feedback">
                    Loading company profile...
                  </p>
                )}

                {error && (
                  <div className="jc-company-alert error">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="jc-company-alert success">
                    {message}
                  </div>
                )}

                {!loading && loaded && (
                  <div className="jc-company-profile-body">

                    {editing ? (
                      <form onSubmit={handleSave}>
                        <div className="jc-company-form-grid">

                          <div className="jc-company-field full">
                            <label htmlFor="company_name">
                              Company Name
                            </label>
                            <input
                              id="company_name"
                              name="company_name"
                              value={company.company_name}
                              onChange={handleChange}
                              required
                            />
                          </div>

                          <div className="jc-company-field full">
                            <label htmlFor="description">
                              Description
                            </label>
                            <textarea
                              id="description"
                              name="description"
                              rows="4"
                              value={company.description}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="jc-company-field">
                            <label htmlFor="website">Website</label>
                            <input
                              id="website"
                              type="url"
                              name="website"
                              value={company.website}
                              onChange={handleChange}
                              placeholder="https://example.com"
                            />
                          </div>

                          <div className="jc-company-field">
                            <label htmlFor="location">Location</label>
                            <input
                              id="location"
                              name="location"
                              value={company.location}
                              onChange={handleChange}
                            />
                          </div>

                        </div>

                        <div className="jc-company-actions mt-4">
                          <button
                            className="jc-company-primary-btn"
                            type="submit"
                            disabled={saving}
                          >
                            {saving ? 'Saving...' : 'Save Changes'}
                          </button>

                          <button
                            className="jc-company-secondary-btn"
                            type="button"
                            disabled={saving}
                            onClick={loadCompanyProfile}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="jc-company-info-list">

                        <div className="jc-company-info-row">
                          <span>Company Name</span>
                          <strong>{company.company_name || '-'}</strong>
                        </div>

                        <div className="jc-company-info-row">
                          <span>Description</span>
                          <strong>{company.description || '-'}</strong>
                        </div>

                        <div className="jc-company-info-row">
                          <span>Website</span>
                          <strong>{company.website || '-'}</strong>
                        </div>

                        <div className="jc-company-info-row">
                          <span>Location</span>
                          <strong>{company.location || '-'}</strong>
                        </div>

                        <div className="jc-company-info-row">
                          <span>Approval Status</span>
                          <strong
                            className={
                              company.is_approved ? 'approved' : 'pending'
                            }
                          >
                            {company.is_approved ? 'Approved' : 'Pending'}
                          </strong>
                        </div>

                      </div>
                    )}
                  </div>
                )}

                {!loading && !loaded && !error && (
                  <div className="jc-company-empty">
                    <span>◎</span>
                    <h4>Company profile</h4>
                    <p>Load your company information to view or edit it.</p>
                    <button
                      type="button"
                      className="jc-company-primary-btn"
                      onClick={loadCompanyProfile}
                    >
                      Load Profile
                    </button>
                  </div>
                )}

              </div>
            )}

          </section>
        </div>
      </div>
    </main>
  );
}
