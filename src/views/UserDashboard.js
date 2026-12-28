import { useEffect, useState } from "react";

function UserDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/applications/my/")
      .then(res => res.json())
      .then(data => {
        setApplications(
          Array.isArray(data) ? data : data.results || []
        );
      });
  }, []);

  return (
    <div>
       <h2>My Applications</h2> 

      {applications.map(app => (
        <p key={app.id}>Status: {app.status}</p>
      ))}
    </div>
  );
}

export default UserDashboard;