
import { useEffect, useState } from "react";
import axios from "axios";
import "./EmployerDashboard.css";

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access");

    axios.get("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((response) => {
        setJobs(response.data.results);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const closeJob = (id) => {
    axios.delete(
      `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/${id}/`,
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

          </div>
        ))}
      </div>

    </div>
  );
}

export default EmployerDashboard;
