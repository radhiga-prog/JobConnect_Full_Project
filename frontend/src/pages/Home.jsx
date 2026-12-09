import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { getApiError, getJobs, getListItems } from '../services/api.js';

export default function Home() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getJobs({ featured: true, limit: 4 })
      .then((data) => setFeaturedJobs(getListItems(data).slice(0, 4)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  function searchJobs(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (title.trim()) params.set('search', title.trim());
    if (location.trim()) params.set('location', location.trim());
    navigate(`/jobs${params.size ? `?${params.toString()}` : ''}`);
  }

  return (
    <main>
        <section className="hero-section">
          <div className="container py-5 py-lg-6">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="eyebrow"><i className="bi bi-stars me-2" />Your next chapter starts here</span>
                <h1 className="hero-title mt-3">Find work that moves <span>you forward.</span></h1>
                <p className="hero-copy mt-3">
                  Explore meaningful opportunities from teams that value your talent. Your next great role is closer than you think.
                </p>
                <form className="search-panel mt-4" onSubmit={searchJobs}>
                  <label className="search-field">
                    <i className="bi bi-search" />
                    <span className="visually-hidden">Job title or keyword</span>
                    <input
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="Job title or keyword"
                      value={title}
                    />
                  </label>
                  <label className="search-field">
                    <i className="bi bi-geo-alt" />
                    <span className="visually-hidden">Location</span>
                    <input
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="City or location"
                      value={location}
                    />
                  </label>
                  <button className="btn btn-primary btn-lg search-button" type="submit">
                    Search jobs
                  </button>
                </form>
                <p className="hero-footnote mt-3 mb-0">
                  <i className="bi bi-shield-check me-1" />A thoughtful search for your next opportunity.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="hero-illustration">
                  <div className="hero-orbit orbit-one" />
                  <div className="hero-orbit orbit-two" />
                  <div className="hero-center-icon"><i className="bi bi-briefcase" /></div>
                  <div className="floating-note note-top"><i className="bi bi-check-circle-fill text-success me-2" />New opportunities</div>
                  <div className="floating-note note-bottom"><i className="bi bi-graph-up-arrow text-primary me-2" />Grow your career</div>
                  <span className="sparkle sparkle-one"><i className="bi bi-stars" /></span>
                  <span className="sparkle sparkle-two"><i className="bi bi-plus-lg" /></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="container">
            <div className="section-heading d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
              <div>
                <span className="eyebrow">Opportunities for you</span>
                <h2 className="section-title mt-2 mb-0">Featured jobs</h2>
                <p className="text-secondary mb-0 mt-2">Explore current roles from the JobConnect listings.</p>
              </div>
              <Link className="btn btn-outline-primary" to="/jobs">
                Browse all jobs <i className="bi bi-arrow-right ms-1" />
              </Link>
            </div>
            {loading && <div className="loading-state"><span className="spinner-border spinner-border-sm text-primary" /> Loading jobs…</div>}
            {error && <div className="alert alert-warning" role="alert">{error}</div>}
            {!loading && !error && featuredJobs.length === 0 && (
              <div className="empty-state">
                <i className="bi bi-briefcase" />
                <h3 className="h5 mt-3">No featured jobs yet</h3>
                <p className="text-secondary mb-0">Check all listings or come back soon for new opportunities.</p>
              </div>
            )}
            {featuredJobs.length > 0 && (
              <div className="row g-4">
                {featuredJobs.map((job) => (
                  <div className="col-md-6 col-xl-3" key={job.id}>
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="career-banner">
          <div className="container d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
            <div>
              <span className="eyebrow eyebrow-light">Make your next move</span>
              <h2 className="section-title text-white mt-2 mb-2">Build a career that feels like yours.</h2>
              <p className="text-white-50 mb-0">Save your applications and keep track of every opportunity in one place.</p>
            </div>
            <Link className="btn btn-light btn-lg text-primary fw-semibold flex-shrink-0" to="/register">
              Get started <i className="bi bi-arrow-right ms-2" />
            </Link>
          </div>
        </section>
    </main>
  );
}
