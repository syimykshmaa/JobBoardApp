import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState({ title: "", company: "", location: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);

  // 🧠 Load jobs from localStorage on first render
  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(savedJobs);
  }, []);

  // 💾 Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddJob = () => {
    if (!formData.title || !formData.company || !formData.location) return;

    const newJob = { ...formData, id: Date.now() };
    setJobs((prev) => [...prev, newJob]);
    setFormData({ title: "", company: "", location: "" });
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
    setFormData({ title: "", company: "", location: "" });
    setIsEditing(false);
    setEditingJobId(null);
  };

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="page-wrapper">
      <div className="app">
        <header className="app-header">
          <h1>💼 Job Board</h1>
          <p>Find your next dream job or post a new one!</p>
        </header>

        <section className="job-form glass-card">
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
          <button className="btn-primary" onClick={isEditing ? handleSaveEdit : handleAddJob}>
            {isEditing ? "💾 Save Changes" : "➕ Add Job"}
          </button>
        </section>

        <section className="job-list">
          {jobs.length === 0 ? (
            <p className="empty">No jobs yet. Add your first one!</p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className="job-card glass-card">
                <h3>{job.title}</h3>
                <p className="company">{job.company}</p>
                <p className="location">📍 {job.location}</p>
                <div className="job-actions">
                  <button className="btn-edit" onClick={() => handleEditJob(job)}>
                    ✏️ Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDeleteJob(job.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
};

export default App;
