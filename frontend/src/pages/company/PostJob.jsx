
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';

export default function PostJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    location: '',
    employment_type: 'Full-time',
    salary_range: '',
    description: '',
    requirements: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...form,
        company_name: 'Login360',
      };

      await api.post('/jobs/', payload);

      alert('Job posted successfully!');
      navigate('/company/my-jobs');
    } catch (err) {
      console.log('Post job error:', err.response?.data);

      const message = err.response?.data
        ? JSON.stringify(err.response.data, null, 2)
        : 'Unable to post job. Please try again.';

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="jc-post-page">
      <div className="container py-4 py-lg-5">

        <section className="jc-post-hero">
          <div>
            <span className="jc-post-eyebrow">EMPLOYER WORKSPACE</span>
            <h1>Post a New Job</h1>
            <p>
              Connect with talented candidates and find the right
              person for your team.
            </p>
          </div>

          <div className="jc-post-hero-icon">＋</div>
        </section>

        <section className="jc-post-card">

          <div className="jc-post-card-header">
            <div>
              <span className="jc-post-section-label">NEW OPPORTUNITY</span>
              <h2>Job Information</h2>
              <p>Complete the details below to publish your opportunity.</p>
            </div>

            <div className="jc-post-icon">✦</div>
          </div>

          {error && (
            <div className="jc-post-error">
              <strong>Unable to post job</strong>
              <pre>{error}</pre>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="jc-post-form-grid">

              <div className="jc-post-field">
                <label htmlFor="title">Job Title <span>*</span></label>
                <input
                  id="title"
                  className="jc-post-input"
                  name="title"
                  placeholder="e.g. Python Developer"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="jc-post-field">
                <label htmlFor="location">Location <span>*</span></label>
                <input
                  id="location"
                  className="jc-post-input"
                  name="location"
                  placeholder="e.g. Coimbatore"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="jc-post-field">
                <label htmlFor="employment_type">Employment Type</label>
                <select
                  id="employment_type"
                  className="jc-post-input"
                  name="employment_type"
                  value={form.employment_type}
                  onChange={handleChange}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>

              <div className="jc-post-field">
                <label htmlFor="salary_range">Salary Range</label>
                <input
                  id="salary_range"
                  className="jc-post-input"
                  name="salary_range"
                  placeholder="e.g. ₹3 - 5 LPA"
                  value={form.salary_range}
                  onChange={handleChange}
                />
              </div>

              <div className="jc-post-field full">
                <label htmlFor="description">
                  Job Description <span>*</span>
                </label>
                <textarea
                  id="description"
                  className="jc-post-input"
                  name="description"
                  placeholder="Describe the job role and responsibilities..."
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="5"
                />
              </div>

              <div className="jc-post-field full">
                <label htmlFor="requirements">Requirements</label>
                <textarea
                  id="requirements"
                  className="jc-post-input"
                  name="requirements"
                  placeholder="Mention skills, qualifications and experience..."
                  value={form.requirements}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

            </div>

            <div className="jc-post-actions">
              <button
                type="button"
                className="jc-post-cancel"
                onClick={() => navigate('/company/dashboard')}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="jc-post-submit"
                disabled={loading}
              >
                {loading ? 'Posting...' : 'Publish Job →'}
              </button>
            </div>
          </form>
        </section>

      </div>
    </main>
  );
}
