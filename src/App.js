import { BrowserRouter, Routes, Route } from "react-router-dom";
import ApplyJob from "./views/ApplyJob";
import MyApplications from "./MyApplications";
import JobForm from "./views/JobForm";
import Navbar from "./components/Navbar";





import Home from "./views/Home";
import Login from "./views/Login";
import Register from "./views/Register";
import Jobs from "./views/Jobs";
import JobDetails from "./views/JobDetails";
import UserDashboard from "./views/UserDashboard";
import Profile from "./views/Profile";
import EmployerDashboard from "./views/EmployerDashboard";
import Company from "./views/Company";
import CreateJob from "./views/CreateJob";
import EditJob from "./views/EditJob";
import Applicants from "./views/Applicants";
import AdminDashboard from "./views/AdminDashboard";
import AccessDenied from "./views/AccessDenied";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";



function App() {
  return (
    <BrowserRouter>
       <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/apply/:jobId" element={<ApplyJob />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/job-form" element={<JobForm />} />
        <Route path="/job-form/:id" element={<JobForm />} />
        <Route path="/applicants/:jobId" element={<Applicants />} />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employer-dashboard"
          element={
            <RoleRoute role="EMPLOYER">
              <EmployerDashboard />
            </RoleRoute>
          }
        />

        <Route
          path="/company"
          element={
            <RoleRoute role="EMPLOYER">
              <Company />
            </RoleRoute>
          }
        />

        <Route
          path="/create-job"
          element={
            <RoleRoute role="EMPLOYER">
              <JobForm />
            </RoleRoute>
          }
        />

        <Route
          path="/edit-job/:id"
          element={
            <RoleRoute role="EMPLOYER">
              <EditJob />
            </RoleRoute>
          }
        />

        <Route
          path="/applicants/:jobId"
          element={
            <RoleRoute role="EMPLOYER">
              <Applicants />
            </RoleRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <RoleRoute role="ADMIN">
              <AdminDashboard />
            </RoleRoute>
          }
        />


        <Route path="/access-denied" element={<AccessDenied />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;