import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import JobDetails from './pages/JobDetails.jsx';
import JobList from './pages/JobList.jsx';
import Login from './pages/Login.jsx';
import MyApplications from './pages/MyApplications.jsx';
import Profile from './pages/Profile.jsx';
import Register from './pages/Register.jsx';
import { clearSession, getStoredUser } from './services/api.js';

function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate replace to="/login" />;
}

function AppLayout() {
  const [user, setUser] = useState(getStoredUser);
  const navigate = useNavigate();

  function handleLogout() {
    clearSession();
    setUser(null);
    navigate('/');
  }

  return (
    <div className="app-shell">
      <Navbar onLogout={handleLogout} user={user} />
      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<JobList />} path="/jobs" />
        <Route element={<JobDetails />} path="/jobs/:id" />
        <Route element={<Login onLogin={setUser} />} path="/login" />
        <Route element={<Register />} path="/register" />
        <Route element={<ProtectedRoute user={user}><Dashboard user={user} /></ProtectedRoute>} path="/dashboard" />
        <Route element={<ProtectedRoute user={user}><MyApplications /></ProtectedRoute>} path="/applications" />
        <Route element={<ProtectedRoute user={user}><Profile /></ProtectedRoute>} path="/profile" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
