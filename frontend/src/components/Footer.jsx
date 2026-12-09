import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-5">
            <Link className="footer-brand" to="/">
              <i className="bi bi-briefcase-fill me-2" />
              JobConnect
            </Link>
            <p className="footer-copy mt-3 mb-0">
              A clearer path to your next opportunity. Discover work that fits your skills and ambitions.
            </p>
          </div>
          <div className="col-6 col-lg-3">
            <h2 className="footer-heading">Explore</h2>
            <Link className="footer-link" to="/jobs">Browse jobs</Link>
            <Link className="footer-link" to="/dashboard">Your dashboard</Link>
            <Link className="footer-link" to="/register">Create an account</Link>
          </div>
          <div className="col-6 col-lg-4">
            <h2 className="footer-heading">About JobConnect</h2>
            <p className="footer-copy">We help job seekers and employers make meaningful connections.</p>
            <a className="footer-link" href="mailto:hello@jobconnect.example">Contact our team</a>
          </div>
        </div>
        <div className="footer-bottom mt-4 pt-4 d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>© {new Date().getFullYear()} JobConnect</span>
          <span>Find a role where you can do your best work.</span>
        </div>
      </div>
    </footer>
  );
}
