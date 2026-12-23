
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="home-page">

            <section className="hero-section">

                <div className="hero-content">

                    <p className="hero-tag">
                        JOBPORTAL
                    </p>

                    <h1>
                        Find Your <span>Dream Job</span>
                    </h1>

                    <p>
                        Find the right job and take the next step
                        in your career.
                    </p>

                    <button
                        className="explore-btn"
                        onClick={() => navigate("/jobs")}
                    >
                        Explore Jobs
                    </button>

                </div>

            </section>


          

        </div>
    );
}

export default Home;

