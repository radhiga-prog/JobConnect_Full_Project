
import { useEffect, useState } from 'react';
import {
  getApiError,
  getProfile,
  updateProfile,
} from '../services/api.js';

const emptyProfile = {
  username: '',
  email: '',
  first_name: '',
  last_name: '',
  phone: '',
  location: '',
  headline: '',
};

function toProfileForm(data) {
  const source = data.profile
    ? { ...data.user, ...data.profile }
    : (data.user || data);

  return Object.keys(emptyProfile).reduce((profile, key) => {
    profile[key] = source[key] || '';
    return profile;
  }, {});
}

export default function Profile() {
  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getProfile()
      .then((data) => setProfile(toProfileForm(data)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  function updateField(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  }

  async function saveProfile(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const data = await updateProfile(profile);
      setProfile(toProfileForm(data));
      setSuccess('Your profile has been updated.');
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="jc-profile-page">
      <div className="container py-5">

        <section className="jc-profile-hero">
          <div className="jc-profile-hero-content">
            <span className="jc-profile-eyebrow">
              <i className="bi bi-stars me-2" />
              YOUR PROFESSIONAL IDENTITY
            </span>
            <h1>My Profile</h1>
            <p>
              Build your professional identity and keep your details
              updated to help employers discover you.
            </p>
          </div>

          <div className="jc-profile-hero-icon">
            <i className="bi bi-person-vcard" />
          </div>
        </section>

        {loading && (
          <div className="jc-profile-message">
            <span className="spinner-border spinner-border-sm me-2" />
            Loading profile...
          </div>
        )}

        {error && (
          <div className="alert alert-warning mt-4" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <form className="jc-profile-form" onSubmit={saveProfile}>

            <div className="jc-profile-card-heading">
              <div className="jc-profile-avatar">
                <i className="bi bi-person-fill" />
              </div>
              <div className="jc-profile-user-details">
                <h2>
                  {profile.first_name || profile.username || 'Your profile'}
                </h2>
                <p>{profile.email}</p>
                <span>
                  <i className="bi bi-patch-check-fill me-1" />
                  Job seeker profile
                </span>
              </div>
            </div>

            {success && (
              <div className="alert alert-success" role="status">
                <i className="bi bi-check-circle me-2" />
                {success}
              </div>
            )}

            <div className="jc-profile-section-title">
              <div className="jc-profile-section-icon">
                <i className="bi bi-person-lines-fill" />
              </div>
              <div>
                <h3>Personal information</h3>
                <p>Update your basic account details.</p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-username">
                  Username
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-username"
                  name="username"
                  onChange={updateField}
                  value={profile.username}
                />
              </div>

              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-email">
                  Email address
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-email"
                  name="email"
                  onChange={updateField}
                  type="email"
                  value={profile.email}
                />
              </div>

              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-first-name">
                  First name
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-first-name"
                  name="first_name"
                  onChange={updateField}
                  value={profile.first_name}
                />
              </div>

              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-last-name">
                  Last name
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-last-name"
                  name="last_name"
                  onChange={updateField}
                  value={profile.last_name}
                />
              </div>

              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-phone">
                  Phone number
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-phone"
                  name="phone"
                  onChange={updateField}
                  value={profile.phone}
                />
              </div>

              <div className="col-md-6">
                <label className="jc-profile-label" htmlFor="profile-location">
                  Location
                </label>
                <input
                  className="form-control jc-profile-input"
                  id="profile-location"
                  name="location"
                  onChange={updateField}
                  value={profile.location}
                />
              </div>

              <div className="col-12">
                <label className="jc-profile-label" htmlFor="profile-headline">
                  Professional headline
                </label>
                <textarea
                  className="form-control jc-profile-input"
                  id="profile-headline"
                  name="headline"
                  onChange={updateField}
                  rows="4"
                  value={profile.headline}
                  placeholder="Example: Python Full Stack Developer"
                />
              </div>
            </div>

            <div className="jc-profile-form-footer">
              <span>
                <i className="bi bi-shield-check me-2" />
                Keep your information accurate and up to date.
              </span>

              <button
                className="jc-profile-save"
                disabled={saving}
                type="submit"
              >
                <i className="bi bi-check2 me-2" />
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
