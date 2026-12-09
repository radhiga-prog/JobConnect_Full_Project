import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { getApiError, getJobs, getListItems } from '../services/api.js';

export default function JobList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({ search: '', location: '', employment_type: '' });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const query = searchParams.toString();

  useEffect(() => {
    const nextFilters = {
      search: searchParams.get('search') || '',
      location: searchParams.get('location') || '',
      employment_type: searchParams.get('employment_type') || '',
    };
    setFilters(nextFilters);
    setLoading(true);
    setError('');
    getJobs(Object.fromEntries(Object.entries(nextFilters).filter(([, value]) => value)))
      .then((data) => setJobs(getListItems(data)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, [query]);

  function updateFilter(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  }

  function submitSearch(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim()) next.set(key, value.trim());
    });
    setSearchParams(next);
  }

  return (
    <main className="page-shell">
      <div className="container py-5">
        <div className="page-heading mb-4">
          <span className="eyebrow">Find your fit</span>
          <h1 className="section-title mt-2 mb-2">Explore jobs</h1>
          <p className="text-secondary mb-0">Search current opportunities by title, location, or work type.</p>
        </div>
        <form className="filter-panel row g-3 align-items-end mb-4" onSubmit={submitSearch}>
          <div className="col-md-5">
            <label className="form-label" htmlFor="job-search">Job title or keyword</label>
            <div className="input-icon-wrap">
              <i className="bi bi-search" />
              <input className="form-control" id="job-search" name="search" onChange={updateFilter} placeholder="e.g. Product designer" value={filters.search} />
            </div>
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="job-location">Location</label>
            <div className="input-icon-wrap">
              <i className="bi bi-geo-alt" />
              <input className="form-control" id="job-location" name="location" onChange={updateFilter} placeholder="City or region" value={filters.location} />
            </div>
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="job-type">Work type</label>
            <select className="form-select" id="job-type" name="employment_type" onChange={updateFilter} value={filters.employment_type}>
              <option value="">All types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div className="col-md-2 d-grid">
            <button className="btn btn-primary" type="submit"><i className="bi bi-search me-2" />Search</button>
          </div>
        </form>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">Available opportunities</h2>
          {!loading && !error && <span className="small text-secondary">{jobs.length} result{jobs.length === 1 ? '' : 's'}</span>}
        </div>
        {loading && <div className="loading-state"><span className="spinner-border spinner-border-sm text-primary" /> Loading jobs…</div>}
        {error && <div className="alert alert-warning" role="alert">{error}</div>}
        {!loading && !error && jobs.length === 0 && (
          <div className="empty-state">
            <i className="bi bi-search" />
            <h3 className="h5 mt-3">No matching jobs found</h3>
            <p className="text-secondary mb-0">Try another title or location, or clear a filter.</p>
          </div>
        )}
        {!loading && !error && jobs.length > 0 && (
          <div className="row g-4">
            {jobs.map((job) => (
              <div className="col-md-6 col-xl-4" key={job.id}>
                <JobCard job={job} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
