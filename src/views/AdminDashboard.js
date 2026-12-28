
import axios from "axios";
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {

    const [users, setUsers] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);

    useEffect(() => {

        const token = localStorage.getItem("access");

        const headers = {
            Authorization: `Bearer ${token}`
        };

        axios.get(
            "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/users/",
            { headers }
        )
        .then(res => {
            setUsers(res.data);
        })
        .catch(error => {
            console.log("USERS ERROR:", error);
        });


        axios.get(
            "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/jobs/",
            { headers }
        )
        .then(res => {
            setJobs(res.data);
        })
        .catch(error => {
            console.log("JOBS ERROR:", error);
        });


        axios.get(
            "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/applications/",
            { headers }
        )
        .then(res => {
            setApplications(res.data);
        })
        .catch(error => {
            console.log("APPLICATION ERROR:", error);
        });

    }, []);


  

    const changeStatus = (user) => {

        const enabled = !user.enabled;

        axios.patch(
            `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/users/${user.id}/status/`,
            {
                enabled: enabled
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
        .then(() => {

            setUsers(
                users.map(u =>
                    u.id === user.id
                        ? { ...u, enabled: enabled }
                        : u
                )
            );

            alert("User status updated");

        })
        .catch(error => {

            console.log("USER STATUS ERROR:", error.response?.data);

            alert("Failed to update user status");

        });

    };


  

    const deactivateJob = (job) => {

        axios.patch(
            `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/jobs/${job.id}/status/`,
            {
                status: "INACTIVE"
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
        .then(() => {

            setJobs(
                jobs.map(j =>
                    j.id === job.id
                        ? { ...j, status: "INACTIVE" }
                        : j
                )
            );

            alert("Job Deactivated");

        })
        .catch(error => {

            console.log("DEACTIVATE ERROR:", error.response?.status);
            console.log("ERROR:", error.response?.data);

            alert("Failed to deactivate job");

        });

    };




    const deleteJob = (job) => {

        if (!window.confirm("Delete this job?")) {
            return;
        }

        axios.delete(
            `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/admin/jobs/${job.id}/`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
        .then(() => {

            setJobs(
                jobs.filter(j => j.id !== job.id)
            );

            alert("Job Deleted");

        })
        .catch(error => {

            console.log("DELETE ERROR:", error.response?.data);

            alert("Failed to delete job");

        });

    };


    return (
        <div className="admin-dashboard">

            <h2>Admin Dashboard</h2>


      

            <h3>Users</h3>

            <div className="users-grid">

                {users.map(user => (

                    <div className="admin-card" key={user.id}>

                        <p>Name: {user.name}</p>

                        <p>Email: {user.email}</p>

                        <p>Role: {user.role}</p>

                        <p>
                            Status: {user.enabled ? "Enabled" : "Disabled"}
                        </p>

                        <button onClick={() => changeStatus(user)}>
                            {user.enabled ? "Disable" : "Enable"}
                        </button>

                    </div>

                ))}

            </div>


    

            <h3>Jobs</h3>

            <div className="jobs-grid">

                {jobs.map(job => (

                    <div className="admin-card" key={job.id}>

                        <p>Title: {job.title}</p>

                        <p>Company: {job.company}</p>

                        <p>Location: {job.location}</p>

                        <p>Status: {job.status}</p>

                        <button onClick={() => deactivateJob(job)}>
                            Deactivate
                        </button>

                        <button onClick={() => deleteJob(job)}>
                            Delete
                        </button>

                    </div>

                ))}

            </div>



            <h3>Applications</h3>

            <div className="applications-grid">

                {applications.map(application => (

                    <div className="admin-card" key={application.id}>

                        <p>
                            Applicant: {application.user}
                        </p>

                        <p>
                            Job: {application.job}
                        </p>

                        <p>
                            Status: {application.status}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default AdminDashboard;

