
import "./Applicants.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function Applicants() {

    const { jobId } = useParams();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        axios.get(
            `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/${jobId}/applications/`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
        .then((response) => {
            setApplications(response.data.results || response.data);
            setLoading(false);
        })
        .catch(() => {
            setError("Failed to load applicants");
            setLoading(false);
        });

    }, [jobId]);


    const updateStatus = (id, status) => {

        axios.patch(
            `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/applications/${id}/status/`,
            { status },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`
                }
            }
        )
        .then((response) => {

            setApplications(
                applications.map((application) =>
                    application.id === id
                        ? {
                            ...application,
                            status: response.data.status
                        }
                        : application
                )
            );

        })
        .catch((error) => {

            alert(
                error.response?.data?.message ||
                "Failed to update status"
            );

        });

    };


    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;


    return (
        <div className="applicants-page">

            <h2>Applicants</h2>

            {applications.length === 0 ? (

                <p>No applicants found</p>

            ) : (

                <div className="applicants-grid">

                    {applications.map((application) => (

                        <div
                            className="applicant-card"
                            key={application.id}
                        >

                            <p>
                                <strong>Applicant ID:</strong>{" "}
                                {application.id}
                            </p>

                            <p>
                                <strong>Applicant:</strong>{" "}
                                {application.applicant_name}
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                {application.applicant_email}
                            </p>

                            <p>
                                <strong>Cover Letter:</strong>{" "}
                                {application.coverLetter}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {application.status}
                            </p>


                            <div className="applicant-buttons">

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.id,
                                            "SHORTLISTED"
                                        )
                                    }
                                >
                                    Shortlist
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.id,
                                            "REJECTED"
                                        )
                                    }
                                >
                                    Reject
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.id,
                                            "SELECTED"
                                        )
                                    }
                                >
                                    Select
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}
export default Applicants;

