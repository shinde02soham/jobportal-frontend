import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./JobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);

  useEffect(() => {
    fetch(`https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/${id}/`)
      .then(res => res.json())
      .then(data => setJob(data))
      .catch(error => console.log("ERROR:", error));
  }, [id]);

  const role = localStorage.getItem("role");

  const applyJob = () => {
    navigate(`/apply/${id}`);
  };

  if (!job) {
    return <h2 className="details-loading">Loading...</h2>;
  }

  return (
    <div className="details-page">
      <div className="details-box">

        <h2>{job.title}</h2>

        {job.companyLogo && (
          <img
            src={`https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP${job.companyLogo}`}
            alt={job.companyName}
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "10px"
            }}
          />
        )}

        <p><strong>Company Name :</strong> {job.companyName}</p>
        <p><strong>Description :</strong> {job.description}</p>
        <p><strong>Skills :</strong> {job.skills}</p>
        <p><strong>Salary :</strong> ₹{job.salaryMin} - ₹{job.salaryMax}</p>
        <p><strong>Location :</strong> {job.location}</p>
        <p><strong>Type :</strong> {job.jobType}</p>

        {role === "USER" && (
          <button className="apply-now-btn" onClick={applyJob}>
            Apply Now
          </button>
        )}

      </div>
    </div>
  );
}

export default JobDetails;