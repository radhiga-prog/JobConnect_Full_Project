import { useState } from 'react';

export default function PostJob() {
  const [form, setForm] = useState({
    title: '',
    location: '',
    employment_type: 'Full-time',
    salary_range: '',
    description: '',
    requirements: '',
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Job form submitted successfully!');
  }

  return (
    <div className="container py-4">
      <h2>Post a New Job</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Job Title</label>
          <input
            className="form-control"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Location</label>
          <input
            className="form-control"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Employment Type</label>
          <select
            className="form-select"
            name="employment_type"
            value={form.employment_type}
            onChange={handleChange}
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Salary Range</label>
          <input
            className="form-control"
            name="salary_range"
            value={form.salary_range}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            className="form-control"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Requirements</label>
          <textarea
            className="form-control"
            name="requirements"
            value={form.requirements}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Submit Job
        </button>
      </form>
    </div>
  );
}