
import api from "../services/api";
import { useEffect, useState } from "react";
import "./Company.css";

function Company() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [website, setWebsite] = useState("");
    const [location, setLocation] = useState("");
    const [logo, setLogo] = useState(null);

    useEffect(() => {
        api.get("/jobportal/companies/")
            .then((response) => {
                setName(response.data.name);
                setDescription(response.data.description);
                setWebsite(response.data.website);
                setLocation(response.data.location);
            })
            .catch((error) => {
                console.log("ERROR:", error);
            });
    }, []);

    const updateCompany = () => {
        const formData = new FormData();

        formData.append("name", name);
        formData.append("description", description);
        formData.append("website", website);
        formData.append("location", location);

        if (logo) {
            formData.append("logo", logo);
        }

        api.put(
            "/jobportal/companies/",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        )
            .then(() => {
                alert("Company Updated");
            })
            .catch((error) => {
                console.log(error.response?.data);
            });
    };

    return (
        <div className="company-page">
            <div className="company-box">

                <h2>Company</h2>

                <div style={{ position: "relative" }}>
                    <input
                        placeholder="Company Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ width: "100%", paddingRight: "50px" }}
                    />

                    <img
                        src="/company-logo.png"
                        alt="Company Logo"
                        style={{
                            position: "absolute",
                            left: "450px",
                            top: "12px",
                            width: "25px",
                            height: "25px"
                        }}
                    />
                </div>

                <input
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    placeholder="Website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />

                <input
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <input
                    type="file"
                    onChange={(e) => setLogo(e.target.files[0])}
                />

                <button type="button" onClick={updateCompany}>
                    Update Company
                </button>

            </div>
        </div>
    );
}

export default Company;
