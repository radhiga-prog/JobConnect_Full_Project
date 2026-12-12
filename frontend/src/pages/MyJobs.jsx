import { useState } from 'react';

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);

  function deleteJob(id) {
    setJobs(jobs.filter((job) => job.id !== id));
  }

  return (
    <div className="container py-4">
      <h2>My Posted Jobs</h2>
      <p>Manage your company job postings.</p>

      {jobs.length === 0 ? (
        <div className="alert alert-info mt-4">
          No jobs posted yet.
        </div>
      ) : (
        <div className="row g-3 mt-2">
          {jobs.map((job) => (
            <div className="col-md-6" key={job.id}>
              <div className="card p-3 shadow-sm">
                <h5>{job.title}</h5>
                <p>{job.location}</p>
                <p>{job.employment_type}</p>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteJob(job.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}