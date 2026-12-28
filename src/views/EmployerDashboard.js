
import { useEffect, useState } from "react";
import axios from "axios";
import "./EmployerDashboard.css";

const API = "https://job-portal-backend-production-f1e3b79f.up.railway.app";

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("access");

    axios.get(`${API}/jobportal/jobs/`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(async (response) => {
        const jobList = response.data.results || response.data;
        setJobs(jobList);

        const applicationData = {};

        await Promise.all(
          jobList.map(async (job) => {
            try {
              const result = await axios.get(
                `${API}/jobportal/jobs/${job.id}/applications/`,
                {
                  headers: {
                    Authorization: `Bearer ${token}`
                  }
                }
              );

              applicationData[job.id] = result.data;
            } catch (error) {
              console.log("Application error:", error.response?.data);
              applicationData[job.id] = [];
            }
          })
        );

        setApplications(applicationData);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const closeJob = (id) => {
    axios.delete(
      `${API}/jobportal/jobs/${id}/`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`
        }
      }
    )
      .then(() => {
        alert("Job Closed");
        window.location.reload();
      })
      .catch((error) => {
        console.log(error.response?.data);
      });
  };

  return (
    <div className="employer-page">

      <div className="employer-header">
        <h2>Employer Dashboard</h2>

        <a href="/create-job" className="create-btn">
          Create Job
        </a>
      </div>

      <div className="employer-jobs">
        {jobs.map((job) => (
          <div className="employer-job-card" key={job.id}>

            <h3>{job.title}</h3>

            <p>📍 {job.location}</p>
            <p>Status: {job.status}</p>

            <div className="job-actions">
              <a href={`/edit-job/${job.id}`} className="edit-btn">
                Edit
              </a>

              <button onClick={() => closeJob(job.id)}>
                Close
              </button>
            </div>

            <hr />

            <h3>Applications</h3>

            {applications[job.id] === undefined ? (
              <p>Loading applications...</p>
            ) : applications[job.id].length === 0 ? (
              <p>No applications yet.</p>
            ) : (
              applications[job.id].map((app) => (
                <div key={app.id} className="application-card">
                  <h4>{app.applicant_name}</h4>
                  <p>Email: {app.applicant_email}</p>
                  <p>Status: {app.status}</p>
                  <p>Cover Letter: {app.coverLetter}</p>
                  <p>
                    Applied: {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}

          </div>
        ))}
      </div>

    </div>
  );
}

export default EmployerDashboard;
