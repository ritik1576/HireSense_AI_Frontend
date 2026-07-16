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
import RoleProtectedRoute from './components/RoleProtectedRoute';
import Unauthorized from './pages/auth/Unauthorized';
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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl text-primary font-semibold mb-4">Candidate Dashboard</h1>
      <p className="text-foreground/70">Welcome to your dashboard. Your applications will appear here.</p>
    </div>
  );
}

// Basic Admin Dashboard placeholder
function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl text-primary font-semibold mb-4">Admin Dashboard</h1>
      <p className="text-foreground/70">Welcome to your admin console. All administrative controls appear here.</p>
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
        <Route path="/unauthorized" element={<Unauthorized />} />
        
        {/* Dashboards */}
        <Route path="/dashboard" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <Dashboard />
          </RoleProtectedRoute>
        } />
        
        <Route path="/candidate-dashboard" element={
          <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
            <CandidateDashboard />
          </RoleProtectedRoute>
        } />
        <Route path="/candidate/dashboard" element={
          <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
            <CandidateDashboard />
          </RoleProtectedRoute>
        } />
        <Route path="/admin/dashboard" element={
          <RoleProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </RoleProtectedRoute>
        } />

        {/* Legacy / Shared Routes */}
        <Route path="/candidates" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <Candidates />
          </RoleProtectedRoute>
        } />
        <Route path="/resume-upload" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <ResumeUpload />
          </RoleProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        {/* Recruiter Routes */}
        <Route path="/recruiter/candidates" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterCandidates />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/candidates/:id" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterCandidateDetails />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/resume-screening" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterResumeScreening />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/ai-matching" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterAIMatching />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/interviews" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterInterviews />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/analytics" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterAnalytics />
          </RoleProtectedRoute>
        } />
        <Route path="/recruiter/profile" element={
          <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
            <RecruiterProfile />
          </RoleProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;