import { Navigate } from "react-router-dom";

function RoleRoute({ children, role }) {
  const token = localStorage.getItem("access");
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== role) {
    return <Navigate to="/access-denied" replace />;
  }

  return children;
}

export default RoleRoute;