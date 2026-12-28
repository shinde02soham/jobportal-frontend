
import "./Register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("USER");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleRegister = async () => {

    setError("");
    setLoading(true);

    try {

      await axios.post(
        "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/",
        {
          name: name,
          email: email,
          password: password,
          phone: phone,
          role: role
        }
      );


     

      localStorage.setItem("registerEmail", email);
      localStorage.setItem("registerPassword", password);


    

      navigate("/login");


    } catch (error) {

      console.log(
        "REGISTER ERROR:",
        error.response?.data
      );

      if (error.response?.data) {

        setError(
          JSON.stringify(error.response.data)
        );

      } else {

        setError("Registration failed");

      }

    } finally {

      setLoading(false);

    }
  };


  return (
    <div className="register-page">

      <div className="register-box">

        <h2>Register</h2>


        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />


        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />


        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >

          <option value="USER">
            USER
          </option>

          <option value="EMPLOYER">
            EMPLOYER
          </option>

        </select>


        {error && (
          <p>{error}</p>
        )}


        <button
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>

      </div>

    </div>
  );
}

export default Register;
