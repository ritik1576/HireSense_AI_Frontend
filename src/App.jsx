import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Candidates from './pages/Candidates';
import ResumeUpload from './pages/ResumeUpload';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

// Basic Candidate Dashboard placeholder
function CandidateDashboard() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl text-primary font-semibold mb-4">Candidate Dashboard</h1>
      <p className="text-foreground/70">Welcome to your dashboard. Your applications will appear here.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/candidate-dashboard" element={
          <ProtectedRoute allowedRoles={['CANDIDATE']}>
            <CandidateDashboard />
          </ProtectedRoute>
        } />

        <Route path="/candidates" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <Candidates />
          </ProtectedRoute>
        } />
        <Route path="/resume-upload" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <ResumeUpload />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER', 'CANDIDATE']}>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;