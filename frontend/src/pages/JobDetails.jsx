
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  applyForJob,
  getApiError,
  getJobById,
  hasSession,
} from '../services/api.js';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getJobById(id)
      .then(setJob)
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleApply() {
    if (!hasSession()) {
      navigate('/login');
      return;
    }

    setError('');
    setNotice('');
    setApplying(true);

    try {
      await applyForJob(id);
      setNotice('Your application has been submitted.');
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setApplying(false);
    }
  }

  return (
    <main className="jc-details-page">
      <section className="jc-details-hero">
        <div className="container">
          <Link className="jc-details-back" to="/jobs">
            <i className="bi bi-arrow-left" /> Back to jobs
          </Link>
          <span className="jc-details-hero-label">CAREER OPPORTUNITY</span>
          <h1>Find the role that moves you forward.</h1>
          <p>Explore the details and take your next career step.</p>
        </div>
      </section>

      <section className="jc-details-content">
        <div className="container">
          {loading && (
            <div className="jc-details-message">
              <span className="spinner-border spinner-border-sm text-primary" />
              {' '}Loading job details...
            </div>
          )}

          {error && (
            <div className="alert alert-warning mt-3" role="alert">
              {error}
            </div>
          )}

          {!loading && job && (
            <div className="row g-4">
              <div className="col-lg-8">
                <article className="jc-details-card">
                  <div className="jc-details-company">
                    <div className="jc-details-company-icon">
                      <i className="bi bi-buildings-fill" />
                    </div>

                    <div className="flex-grow-1">
                      <span className="jc-details-label">JOB OPENING</span>
                      <h2>{job.title}</h2>
                      <p>{job.company_name || job.company}</p>
                    </div>

                    {job.is_featured && (
                      <span className="jc-details-featured">
                        <i className="bi bi-stars" /> Featured
                      </span>
                    )}
                  </div>

                  <div className="jc-details-meta">
                    <div>
                      <i className="bi bi-geo-alt-fill" />
                      <span>{job.location}</span>
                    </div>

                    {job.employment_type && (
                      <div>
                        <i className="bi bi-clock-fill" />
                        <span>{job.employment_type}</span>
                      </div>
                    )}

                    {(job.salary_range || job.salary) && (
                      <div>
                        <i className="bi bi-cash-stack" />
                        <span>{job.salary_range || job.salary}</span>
                      </div>
                    )}
                  </div>

                  <div className="jc-details-divider" />

                  <section className="jc-details-section">
                    <div className="jc-details-section-title">
                      <span><i className="bi bi-file-earmark-text" /></span>
                      <h3>About this role</h3>
                    </div>
                    <p>{job.description}</p>
                  </section>

                  {job.requirements && (
                    <section className="jc-details-section jc-requirements">
                      <div className="jc-details-section-title">
                        <span><i className="bi bi-check2-circle" /></span>
                        <h3>What you'll bring</h3>
                      </div>

                      {Array.isArray(job.requirements) ? (
                        <ul>
                          {job.requirements.map((requirement, index) => (
                            <li key={`${index}-${requirement}`}>
                              <i className="bi bi-check-circle-fill" />
                              {requirement}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>{job.requirements}</p>
                      )}
                    </section>
                  )}
                </article>
              </div>

              <div className="col-lg-4">
                <aside className="jc-apply-card">
                  <div className="jc-apply-icon">
                    <i className="bi bi-send-fill" />
                  </div>

                  <span className="jc-details-label">TAKE THE NEXT STEP</span>
                  <h3>Interested in this role?</h3>
                  <p>
                    Submit your application and track its progress from
                    your JobConnect dashboard.
                  </p>

                  {notice && (
                    <div className="alert alert-success py-2" role="status">
                      <i className="bi bi-check-circle-fill me-2" />
                      {notice}
                    </div>
                  )}

                  {error && (
                    <div className="alert alert-warning py-2" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    className="jc-apply-button"
                    disabled={applying || Boolean(notice)}
                    onClick={handleApply}
                    type="button"
                  >
                    {applying
                      ? 'Submitting...'
                      : notice
                        ? 'Application submitted'
                        : 'Apply for this job'}
                    {!applying && !notice && (
                      <i className="bi bi-arrow-right" />
                    )}
                  </button>

                  {!hasSession() && (
                    <p className="jc-apply-login-note">
                      <i className="bi bi-info-circle" /> You'll need to log
                      in before applying.
                    </p>
                  )}

                  <div className="jc-apply-note">
                    <i className="bi bi-shield-check" />
                    Your application is managed securely through JobConnect.
                  </div>
                </aside>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
