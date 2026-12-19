import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container py-5">
        <div className="row g-4 footer-main">

          <div className="col-lg-5 col-md-12">
            <Link className="footer-brand" to="/">
              <i className="bi bi-briefcase-fill me-2" />
              JobConnect
            </Link>

            <p className="footer-copy mt-3">
              A clearer path to your next opportunity.
              Discover work that fits your skills and ambitions.
            </p>

            <p className="footer-tagline mt-3 mb-0">
              Your career journey starts here.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h2 className="footer-heading">Explore</h2>

            <div className="footer-links">
              <Link className="footer-link" to="/jobs">
                <i className="bi bi-search me-2" />
                Browse jobs
              </Link>

              <Link className="footer-link" to="/dashboard">
                <i className="bi bi-grid me-2" />
                Your dashboard
              </Link>

              <Link className="footer-link" to="/register">
                <i className="bi bi-person-plus me-2" />
                Create an account
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <h2 className="footer-heading">About JobConnect</h2>

            <p className="footer-copy">
              We help job seekers and employers make meaningful
              connections and discover new opportunities.
            </p>

            <a
              className="footer-link contact-link"
              href="mailto:hello@jobconnect.example"
            >
              <i className="bi bi-envelope me-2" />
              Contact our team
            </a>
          </div>

        </div>

        <div className="footer-bottom mt-5 pt-4">
          <span>
            © {new Date().getFullYear()} JobConnect. All rights reserved.
          </span>

          <span>
            Find a role where you can do your best work.
          </span>
        </div>
      </div>
    </footer>
  );
}