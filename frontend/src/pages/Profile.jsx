import { useEffect, useState } from 'react';
import { getApiError, getProfile, updateProfile } from '../services/api.js';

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
  const source = data.profile ? { ...data.user, ...data.profile } : (data.user || data);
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
    setProfile({ ...profile, [event.target.name]: event.target.value });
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
    <main className="page-shell">
      <div className="container py-5">
        <div className="page-heading mb-4">
          <span className="eyebrow">Your details</span>
          <h1 className="section-title mt-2 mb-2">Profile</h1>
          <p className="text-secondary mb-0">Keep your information up to date for employers.</p>
        </div>
        {loading && <div className="loading-state"><span className="spinner-border spinner-border-sm text-primary" /> Loading profile…</div>}
        {error && <div className="alert alert-warning" role="alert">{error}</div>}
        {!loading && !error && (
          <form className="profile-panel" onSubmit={saveProfile}>
            {success && <div className="alert alert-success" role="status">{success}</div>}
            <div className="profile-heading mb-4">
              <div className="profile-avatar"><i className="bi bi-person" /></div>
              <div><h2 className="h5 mb-1">{profile.first_name || profile.username}</h2><p className="text-secondary mb-0">{profile.email}</p></div>
            </div>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-username">Username</label>
                <input className="form-control" id="profile-username" name="username" onChange={updateField} value={profile.username} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-email">Email</label>
                <input className="form-control" id="profile-email" name="email" onChange={updateField} type="email" value={profile.email} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-first-name">First name</label>
                <input className="form-control" id="profile-first-name" name="first_name" onChange={updateField} value={profile.first_name} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-last-name">Last name</label>
                <input className="form-control" id="profile-last-name" name="last_name" onChange={updateField} value={profile.last_name} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-phone">Phone</label>
                <input className="form-control" id="profile-phone" name="phone" onChange={updateField} value={profile.phone} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="profile-location">Location</label>
                <input className="form-control" id="profile-location" name="location" onChange={updateField} value={profile.location} />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="profile-headline">Professional headline</label>
                <textarea className="form-control" id="profile-headline" name="headline" onChange={updateField} rows="3" value={profile.headline} />
              </div>
            </div>
            <div className="d-flex justify-content-end mt-4">
              <button className="btn btn-primary px-4" disabled={saving} type="submit">
                <i className="bi bi-check2 me-2" />{saving ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
