import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const role = localStorage.getItem("role");
  const location = useLocation();
  const [name, setName] = useState("");

  useEffect(() => {
    if (role) {
      fetch("https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP/jobportal/api/users/me/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
      })
        .then(res => res.json())
        .then(data => setName(data.user?.name || "User"))
        .catch(() => setName("User"));
    }
  }, [role]);

  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <nav>
      <Link to="/">JobPortal</Link>
      <Link to="/">Home</Link>
      {role && <Link to="/jobs">Jobs</Link>}

      {role === "USER" && (
        <>
          <Link to="/profile">Profile</Link>
          <Link to="/applications">My Applications</Link>
        </>
      )}

      {role === "EMPLOYER" && (
        <>
          <Link to="/employer-dashboard">Employer Dashboard</Link>
          <Link to="/company">Company</Link>
        </>
      )}

      {role === "ADMIN" && (
        <Link to="/admin-dashboard">Admin Dashboard</Link>
      )}

      {role ? (
        <>
          <span>{name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;

