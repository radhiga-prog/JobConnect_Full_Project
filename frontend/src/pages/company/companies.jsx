
import { useEffect, useState } from 'react';
import api from '../../services/api.js';

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCompanies() {
      try {
        const response = await api.get('/accounts/companies/');
        const data = response.data;

        setCompanies(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        console.error('Companies error:', err.response?.data || err);
        setError('Unable to load companies. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchCompanies();
  }, []);

  return (
    <div className="container jc-companies-page py-5">
      <div className="jc-companies-hero">
        <span className="jc-companies-eyebrow">JOB CONNECT DIRECTORY</span>
        <h1>Discover Great Companies</h1>
        <p>
          Explore approved companies and discover exciting career opportunities.
        </p>

        <div className="jc-companies-count">
          <span>{companies.length}</span>
          <small>Approved Companies</small>
        </div>
      </div>

      {loading && (
        <div className="jc-companies-loading">
          <div className="jc-companies-spinner"></div>
          <p>Discovering companies...</p>
        </div>
      )}

      {error && (
        <div className="jc-companies-error">
          {error}
        </div>
      )}

      {!loading && !error && companies.length === 0 && (
        <div className="jc-companies-empty">
          <div className="jc-companies-empty-icon">⌂</div>
          <h3>No companies available</h3>
          <p>Approved companies will appear here.</p>
        </div>
      )}

      {!loading && !error && companies.length > 0 && (
        <div className="jc-companies-grid">
          {companies.map((company) => (
            <div className="jc-company-card" key={company.id}>
              <div className="jc-company-card-top">
                <div className="jc-company-avatar">
                  {company.company_name?.charAt(0)?.toUpperCase() || 'C'}
                </div>

                <span className="jc-company-approved">
                  ✓ Approved
                </span>
              </div>

              <h2>{company.company_name}</h2>

              <p className="jc-company-description">
                {company.description || 'No company description available.'}
              </p>

              <div className="jc-company-location">
                <span>📍</span>
                <span>{company.location || 'Location not specified'}</span>
              </div>

              {company.website && (
                <a
                  className="jc-company-website"
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Website ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
