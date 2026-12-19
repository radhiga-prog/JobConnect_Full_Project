import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getApiError, registerUser } from '../services/api.js';

export default function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    setSubmitting(true);

    try {
      await registerUser({
        username: form.username,
        email: form.email,
        password: form.password,
      });

      setSuccess('Your account has been created. You can now log in.');
      setTimeout(() => navigate('/login'), 900);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-icon">
          <i className="bi bi-person-plus" />
        </div>

        <span className="eyebrow">CREATE YOUR ACCOUNT</span>

        <h1 className="h2 mt-2">Join JobConnect</h1>

        <p className="text-secondary mb-4">
          Create your account and take the next step in your career.
        </p>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success" role="status">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="register-username">
              Username
            </label>
            <input
              autoComplete="username"
              className="form-control"
              id="register-username"
              name="username"
              onChange={updateField}
              placeholder="Enter your username"
              required
              value={form.username}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="register-email">
              Email address
            </label>
            <input
              autoComplete="email"
              className="form-control"
              id="register-email"
              name="email"
              onChange={updateField}
              placeholder="Enter your email"
              required
              type="email"
              value={form.email}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="register-password">
              Password
            </label>
            <input
              autoComplete="new-password"
              className="form-control"
              id="register-password"
              minLength="8"
              name="password"
              onChange={updateField}
              placeholder="Create a password"
              required
              type="password"
              value={form.password}
            />
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="register-confirm-password">
              Confirm password
            </label>
            <input
              autoComplete="new-password"
              className="form-control"
              id="register-confirm-password"
              minLength="8"
              name="confirmPassword"
              onChange={updateField}
              placeholder="Re-enter your password"
              required
              type="password"
              value={form.confirmPassword}
            />
          </div>

          <button
            className="btn btn-primary btn-lg w-100"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-secondary mt-4 mb-0">
          Already registered? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}