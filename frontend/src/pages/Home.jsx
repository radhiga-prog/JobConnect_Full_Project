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
    <main className="jc-home">
      <section className="jc-home-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="jc-home-badge">
                <i className="bi bi-stars" /> Your future starts here
              </div>

              <h1 className="jc-home-title">
                Discover work.
                <span> Define your future.</span>
              </h1>

              <p className="jc-home-description">
                Find opportunities that match your skills, connect with
                great companies, and take the next step in your career.
              </p>

              <form className="jc-home-search" onSubmit={searchJobs}>
                <label className="jc-home-search-field">
                  <i className="bi bi-search" />
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Job title or keyword"
                    aria-label="Job title or keyword"
                  />
                </label>

                <span className="jc-search-divider" />

                <label className="jc-home-search-field">
                  <i className="bi bi-geo-alt" />
                  <input
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    placeholder="City or location"
                    aria-label="City or location"
                  />
                </label>

                <button type="submit" className="jc-home-search-btn">
                  Search jobs <i className="bi bi-arrow-right" />
                </button>
              </form>

              <div className="jc-home-trust">
                <i className="bi bi-shield-check" />
                Explore opportunities and manage applications in one place.
              </div>
            </div>

            <div className="col-lg-5">
              <div className="jc-home-visual">
                <div className="jc-visual-glow" />
                <div className="jc-visual-circle circle-one" />
                <div className="jc-visual-circle circle-two" />

                <div className="jc-visual-main-card">
                  <div className="jc-visual-icon">
                    <i className="bi bi-briefcase-fill" />
                  </div>
                  <span className="jc-visual-small">YOUR NEXT CHAPTER</span>
                  <h3>Make your talent matter.</h3>
                  <p>Great opportunities begin with one search.</p>
                  <div className="jc-visual-progress">
                    <span />
                  </div>
                  <div className="jc-visual-progress-label">
                    <span>Career journey</span>
                    <i className="bi bi-stars" />
                  </div>
                </div>

                <div className="jc-floating-card jc-floating-top">
                  <i className="bi bi-check-circle-fill" />
                  New possibilities
                </div>

                <div className="jc-floating-card jc-floating-bottom">
                  <i className="bi bi-graph-up-arrow" />
                  Grow with confidence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="jc-home-featured">
        <div className="container">
          <div className="jc-featured-heading">
            <div>
              <span className="jc-section-label">HANDPICKED OPPORTUNITIES</span>
              <h2>Featured jobs</h2>
              <p>Explore opportunities waiting for your next move.</p>
            </div>

            <Link to="/jobs" className="jc-view-all">
              Explore all jobs <i className="bi bi-arrow-up-right" />
            </Link>
          </div>

          {loading && (
            <div className="loading-state">
              <span className="spinner-border spinner-border-sm text-primary" />
              {' '}Loading jobs...
            </div>
          )}

          {error && (
            <div className="alert alert-warning" role="alert">{error}</div>
          )}

          {!loading && !error && featuredJobs.length === 0 && (
            <div className="jc-home-empty">
              <i className="bi bi-briefcase" />
              <h3>No featured jobs yet</h3>
              <p>Browse all listings to discover available opportunities.</p>
              <Link to="/jobs" className="jc-home-empty-link">
                Browse jobs <i className="bi bi-arrow-right" />
              </Link>
            </div>
          )}

          {!loading && featuredJobs.length > 0 && (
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

      <section className="jc-home-cta">
        <div className="container">
          <div className="jc-cta-inner">
            <div>
              <span>YOUR NEXT OPPORTUNITY IS OUT THERE</span>
              <h2>Ready to make your next move?</h2>
              <p>
                Create your account, explore jobs, and keep your
                applications organized with JobConnect.
              </p>
            </div>

            <Link to="/register" className="jc-cta-button">
              Get started <i className="bi bi-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
