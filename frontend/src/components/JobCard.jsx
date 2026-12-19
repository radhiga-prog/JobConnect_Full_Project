import { Link } from 'react-router-dom';

function formatSalary(job) {
  return job.salary_range || job.salary || 'Salary not listed';
}

export default function JobCard({ job }) {
  return (
    <article className="job-card jc-job-card h-100">
      <div className="jc-job-card-header">
        <div className="jc-job-company-icon">
          <i className="bi bi-buildings" />
        </div>

        <div className="jc-job-title-area">
          <h3>{job.title}</h3>
          <p>{job.company_name || job.company}</p>
        </div>

        {job.is_featured && (
          <span className="jc-job-featured">
            <i className="bi bi-star-fill" /> Featured
          </span>
        )}
      </div>

      <div className="jc-job-meta">
        <span>
          <i className="bi bi-geo-alt" />
          {job.location}
        </span>

        {job.employment_type && (
          <span>
            <i className="bi bi-clock" />
            {job.employment_type}
          </span>
        )}
      </div>

      <div className="jc-job-card-footer">
        <div>
          <small>Salary</small>
          <strong>{formatSalary(job)}</strong>
        </div>

        <Link
          className="jc-job-details-btn"
          to={`/jobs/${job.id}`}
        >
          View Details
          <i className="bi bi-arrow-up-right" />
        </Link>
      </div>
    </article>
  );
}