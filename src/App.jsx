import { useState } from 'react';
import './App.css';

// JobBoard App component
const App = () => {
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Frontend Developer', company: 'Company A', location: 'Remote' },
    { id: 2, title: 'Backend Developer', company: 'Company B', location: 'New York' },
  ]);
  const [formData, setFormData] = useState({ title: '', company: '', location: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddJob = () => {
    if (!formData.title || !formData.company || !formData.location) return;

    const newJob = {
      ...formData,
      id: Date.now(),
    };
    setJobs((prevJobs) => [...prevJobs, newJob]);
    setFormData({ title: '', company: '', location: '' });
  };

  const handleEditJob = (job) => {
    setFormData({ title: job.title, company: job.company, location: job.location });
    setIsEditing(true);
    setEditingJobId(job.id);
  };

  const handleSaveEdit = () => {
    if (!formData.title || !formData.company || !formData.location) return;

    const updatedJobs = jobs.map((job) =>
      job.id === editingJobId ? { ...job, ...formData } : job
    );
    setJobs(updatedJobs);
    setFormData({ title: '', company: '', location: '' });
    setIsEditing(false);
    setEditingJobId(null);
  };

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="app">
      <h1 className="app-title">Job Board</h1>

      <div className="job-form">
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={formData.title}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleInputChange}
        />
        <button className="btn" onClick={isEditing ? handleSaveEdit : handleAddJob}>
          {isEditing ? 'Save Changes' : 'Add Job'}
        </button>
      </div>

      <div className="job-list">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <div className="job-actions">
              <button className="btn edit-btn" onClick={() => handleEditJob(job)}>
                Edit
              </button>
              <button className="btn delete-btn" onClick={() => handleDeleteJob(job.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
