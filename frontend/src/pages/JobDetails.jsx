import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { applyForJob, getApiError, getJobById, hasSession } from '../services/api.js';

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
    <main className="page-shell">
      <div className="container py-5">
        <Link className="back-link" to="/jobs"><i className="bi bi-arrow-left me-2" />Back to jobs</Link>
        {loading && <div className="loading-state mt-4"><span className="spinner-border spinner-border-sm text-primary" /> Loading job details…</div>}
        {error && <div className="alert alert-warning mt-4" role="alert">{error}</div>}
        {!loading && job && (
          <div className="row g-4 mt-2">
            <div className="col-lg-8">
              <article className="details-panel">
                <div className="d-flex flex-column flex-sm-row gap-3 align-items-sm-start">
                  <div className="company-mark company-mark-lg"><i className="bi bi-buildings" /></div>
                  <div className="flex-grow-1">
                    <span className="eyebrow">Job opportunity</span>
                    <h1 className="section-title mt-2 mb-1">{job.title}</h1>
                    <p className="text-secondary mb-0">{job.company_name || job.company}</p>
                  </div>
                  {job.is_featured && <span className="badge text-bg-primary-subtle">Featured</span>}
                </div>
                <div className="details-meta mt-4">
                  <span><i className="bi bi-geo-alt me-2" />{job.location}</span>
                  {job.employment_type && <span><i className="bi bi-clock me-2" />{job.employment_type}</span>}
                  {(job.salary_range || job.salary) && <span><i className="bi bi-cash-coin me-2" />{job.salary_range || job.salary}</span>}
                </div>
                <hr className="my-4" />
                <section className="job-description">
                  <h2 className="h5 mb-3">About this role</h2>
                  <p className="text-secondary job-copy">{job.description}</p>
                </section>
                {job.requirements && (
                  <section className="mt-4">
                    <h2 className="h5 mb-3">What you’ll bring</h2>
                    {Array.isArray(job.requirements)
                      ? <ul className="detail-list">{job.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
                      : <p className="text-secondary job-copy">{job.requirements}</p>}
                  </section>
                )}
              </article>
            </div>
            <div className="col-lg-4">
              <aside className="apply-panel">
                <h2 className="h5">Interested in this role?</h2>
                <p className="text-secondary">Submit your application and track its progress from your dashboard.</p>
                {notice && <div className="alert alert-success py-2" role="status">{notice}</div>}
                <button className="btn btn-primary btn-lg w-100" disabled={applying || Boolean(notice)} onClick={handleApply} type="button">
                  {applying ? 'Submitting…' : notice ? 'Applied' : 'Apply for this job'}
                </button>
                {!hasSession() && <p className="small text-secondary text-center mt-3 mb-0">You’ll be asked to log in before applying.</p>}
              </aside>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
