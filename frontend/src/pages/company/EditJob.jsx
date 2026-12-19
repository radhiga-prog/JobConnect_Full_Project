
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getApiError, getJobById } from '../../services/api.js';

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: '',
    location: '',
    employment_type: 'Full-time',
    salary_range: '',
    description: '',
    requirements: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadJob() {
      try {
        setLoading(true);
        setError('');

        const data = await getJobById(id);

        setJob({
          title: data.title || '',
          location: data.location || '',
          employment_type: data.employment_type || 'Full-time',
          salary_range: data.salary_range || '',
          description: data.description || '',
          requirements: data.requirements || '',
        });
      } catch (err) {
        setError(getApiError(err));
      } finally {
        setLoading(false);
      }
    }

    if (id) loadJob();
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;

    setJob((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');

      await api.patch(`/jobs/${id}/`, job);

      alert('Job updated successfully!');
      navigate('/company/my-jobs');
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading job details...
      </div>
    );
  }

  return (
    <div className="container jc-edit-page py-5">
      <div className="jc-edit-header">
        <span className="jc-edit-eyebrow">COMPANY PORTAL</span>
        <h2>Edit Job</h2>
        <p>Update your job posting information.</p>
      </div>

      <div className="jc-edit-card">
        <div className="jc-edit-card-header">
          <div>
            <h4>Job Details</h4>
            <p>Modify the information below.</p>
          </div>
          <div className="jc-edit-icon">✎</div>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            {Object.keys(job).map((field) => (
              <div
                className={
                  field === 'description' || field === 'requirements'
                    ? 'col-12'
                    : 'col-md-6'
                }
                key={field}
              >
                <label className="jc-edit-label">
                  {field.replace('_', ' ').replace(/\b\w/g, (char) =>
                    char.toUpperCase()
                  )}
                  {['title', 'location', 'description'].includes(field) && ' *'}
                </label>

                {field === 'description' || field === 'requirements' ? (
                  <textarea
                    className="form-control jc-edit-input jc-edit-textarea"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                    rows="5"
                    required={field === 'description'}
                    placeholder={`Enter ${field}...`}
                  />
                ) : field === 'employment_type' ? (
                  <select
                    className="form-select jc-edit-input"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                ) : (
                  <input
                    className="form-control jc-edit-input"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                    placeholder={`Enter ${field.replace('_', ' ')}...`}
                    required={field === 'title' || field === 'location'}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="jc-edit-actions">
            <button
              type="button"
              className="jc-edit-cancel"
              onClick={() => navigate('/company/my-jobs')}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="jc-edit-submit"
              disabled={saving}
            >
              {saving ? 'Updating...' : 'Update Job →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
