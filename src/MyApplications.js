
import { useEffect, useState } from "react";
import "./MyApplications.css";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/applications/my/", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("access"),
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error();
        }
        return res.json();
      })
      .then((data) => {
        setApplications(
          Array.isArray(data) ? data : data.results || []
        );
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load applications");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="app-message">Loading...</p>;
  if (error) return <p className="app-message">{error}</p>;

  return (
    <div className="applications-page">
      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p className="app-message">No applications found</p>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div className="application-card" key={app.id}>
              <h3>{app.job_title}</h3>

              <p><b>Company:</b> {app.company}</p>
              <p><b>Applied Date:</b> {app.appliedAt}</p>
              <p><b>Status:</b> {app.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;

