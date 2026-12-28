
import api from "../services/api";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Input from "../components/Input";
import Select from "../components/Select";
import Textarea from "../components/Textarea";
import Button from "../components/Button";

import "./JobForm.css";


function JobForm() {
    const { id } = useParams();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [skills, setSkills] = useState("");
    const [salaryMin, setSalaryMin] = useState("");
    const [salaryMax, setSalaryMax] = useState("");
    const [location, setLocation] = useState("");
    const [jobType, setJobType] = useState("");

    const [errors, setErrors] = useState({});
    const [generalError, setGeneralError] = useState("");

    useEffect(() => {
        if (id) {
            api.get(`/jobportal/jobs/${id}/`)
                .then((response) => {
                    const job = response.data;

                    setTitle(job.title);
                    setDescription(job.description);
                    setSkills(job.skills);
                    setSalaryMin(job.salaryMin);
                    setSalaryMax(job.salaryMax);
                    setLocation(job.location);
                    setJobType(job.jobType);
                })
                .catch((error) => {
                    console.log("ERROR:", error);

                    if (error.userMessage) {
                        setGeneralError(error.userMessage);
                    } else {
                        setGeneralError(
                            "Server is unavailable. Please try again later."
                        );
                    }
                });
        }
    }, [id]);

    const createJob = () => {
        setErrors({});
        setGeneralError("");

        const data = {
            title,
            description,
            skills,
            salaryMin,
            salaryMax,
            location,
            jobType,
            status: "OPEN"
        };

        const request = id
            ? api.put(`/jobportal/jobs/${id}/`, data)
            : api.post("/jobportal/jobs/", data);

        request
            .then((response) => {
                console.log(response.data);

                alert(
                    id
                        ? "Job Updated Successfully"
                        : "Job Created Successfully"
                );
            })
            .catch((error) => {
                console.log("ERROR:", error.response?.data);

                if (
                    error.response?.status === 400 &&
                    error.response?.data
                ) {
                    setErrors(error.response.data);
                } else if (error.userMessage) {
                    setGeneralError(error.userMessage);
                } else {
                    setGeneralError(
                        "Server is unavailable. Please try again later."
                    );
                }
            });
    };

    return (
        <div className="job-form-page">
            <div className="job-form-box">

                <h2>
                    {id ? "Edit Job" : "Create Job"}
                </h2>

                {generalError && (
                    <p className="form-error">{generalError}</p>
                )}

                <div style={{ color: "white", fontSize: "16px", fontWeight: "bold", marginBottom: "8px" }}>
                    Job Title
                </div>
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                {errors.title && (
                    <p className="form-error">{errors.title[0]}</p>
                )}

                <label>Job Description</label>
                <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                {errors.description && (
                    <p className="form-error">{errors.description[0]}</p>
                )}

                <label>Required Skills</label>
                <Input
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                />

                {errors.skills && (
                    <p className="form-error">{errors.skills[0]}</p>
                )}

                <label>Minimum Salary</label>
                <Input
                    value={salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value)}
                />

                {errors.salaryMin && (
                    <p className="form-error">{errors.salaryMin[0]}</p>
                )}

                <label>Maximum Salary</label>
                <Input
                    value={salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value)}
                />

                {errors.salaryMax && (
                    <p className="form-error">{errors.salaryMax[0]}</p>
                )}

                <label>Job Location</label>
                <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                {errors.location && (
                    <p className="form-error">{errors.location[0]}</p>
                )}

                <label>Job Type</label>
                <Select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                >
                    <option value="">Select Job Type</option>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="INTERNSHIP">Internship</option>
                </Select>

                {errors.jobType && (
                    <p className="form-error">{errors.jobType[0]}</p>
                )}

                <Button
                    type="button"
                    onClick={createJob}
                >
                    {id ? "Update Job" : "Create Job"}
                </Button>

            </div>
        </div>
    );
}

export default JobForm;
