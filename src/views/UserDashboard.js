import { useEffect, useState } from "react";

function UserDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/jobportal/applications/my/")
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