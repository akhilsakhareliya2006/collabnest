import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import DashboardRedirect from './components/common/DashboardRedirect.jsx';
import Layout from './components/layout/Layout.jsx';
import Login from './components/auth/Login.jsx';
import Register from './components/auth/Register.jsx';
import StudentDashboard from './pages/student/StudentDashboard.jsx';
import MyProjects from './pages/student/MyProjects.jsx';
import Profile from './pages/student/Profile.jsx';
import FacultyDashboard from './pages/faculty/FacultyDashboard.jsx';
import ProjectApproval from './pages/faculty/ProjectApproval.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import UserManagement from './pages/admin/UserManagement.jsx';
import ProjectDetails from './components/projects/ProjectDetails.jsx';
import ProjectList from './components/projects/ProjectList.jsx';
import ProjectFiles from './components/files/ProjectFiles.jsx';
import Notifications from './pages/common/Notifications.jsx';
import Home from './pages/Home.jsx';
import Leaderboard from './pages/Leaderboard.jsx';

import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import { USER_ROLES } from './utils/constants.js';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Home />} />

              <Route element={<Layout />}>

                {/* Student Routes */}
                <Route
                  path="/student/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/projects"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
                      <MyProjects />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/browse"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
                      <ProjectList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/profile"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student/leaderboard"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
                      <Leaderboard />
                    </ProtectedRoute>
                  }
                />

                {/* Faculty Routes */}
                <Route
                  path="/faculty/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.FACULTY]}>
                      <FacultyDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/faculty/projects"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.FACULTY]}>
                      <ProjectList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/faculty/pending"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.FACULTY]}>
                      <ProjectApproval />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/faculty/analytics"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.FACULTY]}>
                      <FacultyDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/faculty/leaderboard"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.FACULTY]}>
                      <Leaderboard />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                      <UserManagement />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/projects"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                      <ProjectList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/analytics"
                  element={
                    <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />


                <Route
                  path="/notifications"
                  element={
                    <ProtectedRoute>
                      <Notifications />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/projects/:id"
                  element={
                    <ProtectedRoute>
                      <ProjectDetails />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/projects/:id/files"
                  element={
                    <ProtectedRoute>
                      <ProjectFiles />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardRedirect />
                    </ProtectedRoute>
                  }
                />
              </Route>
            </Routes>
          </Router>
          <Toaster position="top-right" />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

