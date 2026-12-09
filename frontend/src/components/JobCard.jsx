import { Link } from 'react-router-dom';

function formatSalary(job) {
  return job.salary_range || job.salary || 'Salary not listed';
}

export default function JobCard({ job }) {
  return (
    <article className="job-card h-100">
      <div className="d-flex align-items-start gap-3">
        <div className="company-mark"><i className="bi bi-buildings" /></div>
        <div className="min-w-0">
          <h3 className="h5 mb-1">{job.title}</h3>
          <p className="text-secondary mb-0">{job.company_name || job.company}</p>
        </div>
        {job.is_featured && <span className="badge text-bg-primary-subtle ms-auto">Featured</span>}
      </div>
      <div className="job-meta mt-4">
        <span><i className="bi bi-geo-alt me-1" />{job.location}</span>
        {job.employment_type && <span><i className="bi bi-clock me-1" />{job.employment_type}</span>}
      </div>
      <div className="d-flex align-items-center justify-content-between gap-3 mt-4">
        <span className="salary-label">{formatSalary(job)}</span>
        <Link className="btn btn-outline-primary btn-sm" to={`/jobs/${job.id}`}>
          Details <i className="bi bi-arrow-up-right ms-1" />
        </Link>
      </div>
    </article>
  );
}
