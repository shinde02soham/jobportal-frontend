import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <p>{job.job_type}</p>

      <Link className="view-btn" to={`/jobs/${job.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default JobCard;