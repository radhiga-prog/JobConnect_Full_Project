import { Link } from 'react-router-dom';

export default function CompanyDashboard() {
  return (
    <div className="container py-4">
      <h2>Company Dashboard</h2>
      <p>Welcome to your company dashboard!</p>

      <div className="row g-3 mt-3">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Post New Job</h5>
            <p>Add a new job opportunity.</p>
            <Link to="/company/post-job" className="btn btn-primary">
              Post Job
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>My Jobs</h5>
            <p>View your posted jobs.</p>
            <Link to="/company/my-jobs" className="btn btn-primary">
              View Jobs
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Company Profile</h5>
            <p>View your company details.</p>
            <Link to="/company/profile" className="btn btn-primary">
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}