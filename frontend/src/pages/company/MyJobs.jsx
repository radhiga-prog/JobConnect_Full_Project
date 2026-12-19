
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/jobs/my_jobs/');
        const data = response.data;

        setJobs(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        console.log('STATUS:', err.response?.status);
        console.log('ERROR DATA:', JSON.stringify(err.response?.data, null, 2));
        console.log('USER:', localStorage.getItem('jobconnect_user'));

        if (err.response?.status === 401) {
          setError('Please login again.');
        } else if (err.response?.status === 403) {
          setError('Company account required or approval pending.');
        } else {
          setError('Unable to load jobs. Please check backend connection.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  async function deleteJob(id) {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await api.delete(`/jobs/${id}/`);
      setJobs(previous => previous.filter(job => job.id !== id));
    } catch (err) {
      console.error(err.response?.data || err);
      alert('Unable to delete job.');
    }
  }

  if (loading) {
    return (
      <main className="jc-myjobs-page">
        <div className="jc-myjobs-loading">
          <div className="jc-myjobs-spinner"></div>
          <p>Loading your job postings...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="jc-myjobs-page">
      <div className="container py-4 py-lg-5">

        <section className="jc-myjobs-hero">
          <div>
            <span className="jc-myjobs-eyebrow">EMPLOYER WORKSPACE</span>
            <h1>My Posted Jobs</h1>
            <p>
              Manage your opportunities and keep track of your
              company's job postings.
            </p>
          </div>

          <button
            className="jc-myjobs-add"
            onClick={() => navigate('/company/post-job')}
          >
            <span>＋</span> Post New Job
          </button>
        </section>

        <section className="jc-myjobs-summary">
          <div className="jc-myjobs-summary-icon">▣</div>
          <div>
            <span>Total Posted Jobs</span>
            <h2>{jobs.length}</h2>
          </div>
        </section>

        {error && (
          <div className="jc-myjobs-error">
            <strong>Unable to load jobs</strong>
            <p>{error}</p>
          </div>
        )}

        {!error && jobs.length === 0 && (
          <section className="jc-myjobs-empty">
            <div className="jc-myjobs-empty-icon">▣</div>
            <h2>No jobs posted yet</h2>
            <p>
              Start hiring by publishing your first job opportunity.
            </p>

            <button
              className="jc-myjobs-add"
              onClick={() => navigate('/company/post-job')}
            >
              Post Your First Job →
            </button>
          </section>
        )}

        {!error && jobs.length > 0 && (
          <>
            <div className="jc-myjobs-section-heading">
              <div>
                <h2>Your Opportunities</h2>
                <p>All jobs posted by your company.</p>
              </div>
              <span>{jobs.length} Jobs</span>
            </div>

            <div className="row g-4">
              {jobs.map(job => (
                <div className="col-lg-6" key={job.id}>
                  <article className="jc-myjobs-card">

                    <div className="jc-myjobs-card-top">
                      <div className="jc-myjobs-job-icon">
                        {job.title?.charAt(0)?.toUpperCase() || 'J'}
                      </div>

                      <span className="jc-myjobs-tag">
                        {job.employment_type || 'Job'}
                      </span>
                    </div>

                    <h3>{job.title}</h3>

                    <p className="jc-myjobs-company">
                      {job.company_name || 'Your Company'}
                    </p>

                    <div className="jc-myjobs-details">
                      <span>
                        <b>Location</b>
                        {job.location || 'Not specified'}
                      </span>

                      <span>
                        <b>Employment</b>
                        {job.employment_type || 'Not specified'}
                      </span>

                      {job.salary_range && (
                        <span>
                          <b>Salary</b>
                          {job.salary_range}
                        </span>
                      )}
                    </div>

                    <div className="jc-myjobs-card-actions">
                      <button
                        className="jc-myjobs-edit"
                        onClick={() => navigate(`/company/edit-job/${job.id}`)}
                      >
                        Edit Job
                      </button>

                      <button
                        className="jc-myjobs-delete"
                        onClick={() => deleteJob(job.id)}
                      >
                        Delete
                      </button>
                    </div>

                  </article>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </main>
  );
}
