
import { useEffect, useState } from 'react';
import { getMyApplications } from '../../services/api';

export default function CompanyApplicants() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadApplicants() {
      try {
        const response = await getMyApplications();

        const data = Array.isArray(response)
          ? response
          : response.results || response.data || [];

        setApplicants(data);
      } catch (err) {
        console.error('Applicants error:', err);
        setError('Unable to load applicants. Please login again.');
      } finally {
        setLoading(false);
      }
    }

    loadApplicants();
  }, []);

  function getStatusClass(status = 'Pending') {
    const value = status.toLowerCase();

    if (['accepted', 'shortlisted', 'interview'].includes(value)) {
      return 'positive';
    }

    if (['rejected', 'withdrawn'].includes(value)) {
      return 'negative';
    }

    return 'pending';
  }

  return (
    <main className="jc-applicants-page">
      <div className="container py-4 py-lg-5">

        <section className="jc-applicants-hero">
          <div>
            <span className="jc-company-eyebrow">EMPLOYER WORKSPACE</span>
            <h1>Company Applicants</h1>
            <p>Discover and review candidates who applied for your jobs.</p>
          </div>
          <div className="jc-applicants-hero-icon">♙</div>
        </section>

        <section className="jc-applicants-content">
          <div className="jc-applicants-heading">
            <div>
              <span className="jc-company-eyebrow">CANDIDATE MANAGEMENT</span>
              <h2>Applicants Overview</h2>
              <p>Applications received for your job opportunities.</p>
            </div>

            {!loading && !error && (
              <div className="jc-applicants-count">
                <strong>{applicants.length}</strong>
                <span>Total Applicants</span>
              </div>
            )}
          </div>

          {loading && (
            <div className="jc-applicants-state">
              <div className="jc-applicants-loader" />
              <p>Loading applicants...</p>
            </div>
          )}

          {error && (
            <div className="jc-applicants-empty error">
              <span>!</span>
              <h3>Unable to load applicants</h3>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && applicants.length === 0 && (
            <div className="jc-applicants-empty">
              <span>♙</span>
              <h3>No applicants yet</h3>
              <p>When candidates apply for your jobs, their details will appear here.</p>
            </div>
          )}

          {!loading && !error && applicants.length > 0 && (
            <>
              <div className="jc-applicants-table-wrap">
                <table className="jc-applicants-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Email Address</th>
                      <th>Job Position</th>
                      <th>Application Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applicants.map((applicant) => {
                      const name =
                        applicant.user?.username || applicant.name || '-';

                      const email =
                        applicant.user?.email || applicant.email || '-';

                      const jobTitle =
                        applicant.job?.title || applicant.job_title || '-';

                      const status = applicant.status || 'Pending';

                      return (
                        <tr key={applicant.id}>
                          <td>
                            <div className="jc-applicant-name">
                              <span className="jc-applicant-avatar">
                                {name.charAt(0).toUpperCase()}
                              </span>
                              <strong>{name}</strong>
                            </div>
                          </td>

                          <td>{email}</td>
                          <td>
                            <span className="jc-applicant-job">
                              {jobTitle}
                            </span>
                          </td>

                          <td>
                            <span className={`jc-applicant-status ${getStatusClass(status)}`}>
                              <span className="jc-applicant-status-dot" />
                              {status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="jc-applicants-footer">
                Showing {applicants.length} applicant
                {applicants.length !== 1 ? 's' : ''}
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
