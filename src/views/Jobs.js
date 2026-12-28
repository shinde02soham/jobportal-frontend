
import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/")
      .then(res => res.json())
      .then(data => setJobs(data.results || data))
      .catch(() => setJobs([]));
  }, []);

  let filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) &&
    job.location.toLowerCase().includes(location.toLowerCase()) &&
    (type === "" || job.job_type === type)
  );

  if (sort === "low") {
    filteredJobs.sort((a, b) => a.salary - b.salary);
  }

  if (sort === "high") {
    filteredJobs.sort((a, b) => b.salary - a.salary);
  }

  return (
    <div className="jobs-page">

      <h2>Find Your Dream Job</h2>

      <div className="job-filters">

        <input
          placeholder="Search job"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <input
          placeholder="Location"
          value={location}
          onChange={e => setLocation(e.target.value)}
        />

        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="FULL_TIME">Full Time</option>
          <option value="PART_TIME">Part Time</option>
        </select>

        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="low">Salary Low to High</option>
          <option value="high">Salary High to Low</option>
        </select>

      </div>

      <div className="jobs-list">
        {filteredJobs.length === 0 ? (
          <p>No jobs found</p>
        ) : (
          filteredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        )}
      </div>

    </div>
  );
}

export default Jobs;

