import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import RecruiterRegister from './pages/auth/RecruiterRegister';
import CandidateRegister from './pages/auth/CandidateRegister';
import Dashboard from './pages/Dashboard';
import Candidates from './pages/Candidates';
import ResumeUpload from './pages/ResumeUpload';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

import RecruiterCandidates from './pages/recruiter/Candidates';
import RecruiterCandidateDetails from './pages/recruiter/CandidateDetails';
import RecruiterResumeScreening from './pages/recruiter/ResumeScreening';
import RecruiterAIMatching from './pages/recruiter/AIMatching';
import RecruiterInterviews from './pages/recruiter/Interviews';
import RecruiterAnalytics from './pages/recruiter/Analytics';
import RecruiterProfile from './pages/recruiter/Profile';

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
        <Route path="/register/recruiter" element={<RecruiterRegister />} />
        <Route path="/register/candidate" element={<CandidateRegister />} />
        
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
        <Route path="/recruiter/candidates" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterCandidates />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/candidates/:id" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterCandidateDetails />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/resume-screening" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterResumeScreening />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/ai-matching" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterAIMatching />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/interviews" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterInterviews />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/analytics" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterAnalytics />
          </ProtectedRoute>
        } />
        <Route path="/recruiter/profile" element={
          <ProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterProfile />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;