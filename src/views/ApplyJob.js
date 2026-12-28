
import { useState } from "react";
import { useParams } from "react-router-dom";
import "./ApplyJob.css";

function ApplyJob() {
  const { jobId } = useParams();

  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      alert("Please write cover letter");
      return;
    }

    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login again");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/jobs/${jobId}/applications/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            coverLetter: coverLetter.trim(),
          }),
        }
      );

      const responseText = await response.text();

      if (response.ok) {
        alert("Application Submitted Successfully");
        setCoverLetter("");
      } else {
        alert("Application Failed: " + responseText);
      }
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-page">
      <div className="apply-box">

        <h2>Apply Job</h2>

        <p>Job ID: {jobId}</p>

        <textarea
          placeholder="Write your cover letter"
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
        />

        <button onClick={handleApply} disabled={loading}>
          {loading ? "Submitting..." : "Apply Job"}
        </button>

      </div>
    </div>
  );
}

export default ApplyJob;

