
import "./Login.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {

    const registerEmail = localStorage.getItem("registerEmail");
    const registerPassword = localStorage.getItem("registerPassword");

    if (registerEmail) {
      setEmail(registerEmail);
    }

    if (registerPassword) {
      setPassword(registerPassword);
    }

  }, []);


  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/login/",
        {
          email: email,
          password: password
        }
      );

      if (response.data.access) {

        localStorage.setItem(
          "access",
          response.data.access
        );

        localStorage.setItem(
          "refresh",
          response.data.refresh
        );

        localStorage.setItem(
          "role",
          response.data.role
        );

        localStorage.removeItem("registerEmail");
        localStorage.removeItem("registerPassword");


        if (response.data.role === "ADMIN") {

          navigate("/admin-dashboard");

        } else if (response.data.role === "EMPLOYER") {

          navigate("/employer-dashboard");

        } else {

          navigate("/");

        }

      } else {

        alert(
          response.data.message ||
          "Invalid email or password"
        );

      }

    } catch (error) {

      console.log(
        "LOGIN ERROR:",
        error.response?.data
      );

      alert("Login failed");

    }

  };


  return (
    <div className="login-page">

      <div className="login-box">

        <h2>Login</h2>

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

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;
