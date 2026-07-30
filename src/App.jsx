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
import ChangePassword from './pages/auth/ChangePassword';
import { RecruiterProvider } from './contexts/RecruiterContext';
import './App.css';

// Recruiter Pages
import RecruiterCandidates from './pages/recruiter/Candidates';
import RecruiterCandidateDetails from './pages/recruiter/CandidateDetails';
import RecruiterResumeScreening from './pages/recruiter/ResumeScreening';
import RecruiterAIMatching from './pages/recruiter/AIMatching';
import RecruiterInterviews from './pages/recruiter/Interviews';
import RecruiterAnalytics from './pages/recruiter/Analytics';
import RecruiterProfile from './pages/recruiter/Profile';
import RecruiterJobs from './pages/recruiter/Jobs';
import RecruiterJobDetails from './pages/recruiter/JobDetails';
import RecruiterJobApplications from './pages/recruiter/JobApplications';
import RecruiterApplicantDetails from './pages/recruiter/ApplicantDetails';
import RecruiterCompanyProfile from './pages/recruiter/CompanyProfile';
import RecruiterSettings from './pages/recruiter/Settings';
import RecruiterNotifications from './pages/recruiter/Notifications';

// Candidate Pages
import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateMyProfile from './pages/candidate/MyProfile';
import CandidateProfile from './pages/candidate/Profile';
import CandidateUploadResume from './pages/candidate/UploadResume';
import CandidateResumeAnalysis from './pages/candidate/ResumeAnalysis';
import CandidateAppliedJobs from './pages/candidate/AppliedJobs';
import CandidateSavedJobs from './pages/candidate/SavedJobs';
import CandidateInterviewSchedule from './pages/candidate/InterviewSchedule';
import CandidateNotifications from './pages/candidate/Notifications';
import CandidateSettings from './pages/candidate/Settings';
import CandidateResume from './pages/candidate/Resume';
import CandidateJobs from './pages/candidate/Jobs';
import CandidateJobDetails from './pages/candidate/JobDetails';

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
    <RecruiterProvider>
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
          <Route path="/profile/change-password" element={
            <ProtectedRoute>
              <ChangePassword />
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
          <Route path="/recruiter/jobs" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterJobs />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/jobs/:id" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterJobDetails />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/jobs/:jobId/applications" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterJobApplications />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/applications/:applicationId" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterApplicantDetails />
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
          <Route path="/recruiter/company-profile" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterCompanyProfile />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/profile" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterProfile />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/settings" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterSettings />
            </RoleProtectedRoute>
          } />
          <Route path="/recruiter/notifications" element={
            <RoleProtectedRoute allowedRoles={['ADMIN', 'RECRUITER']}>
              <RecruiterNotifications />
            </RoleProtectedRoute>
          } />

          {/* Candidate Routes */}
          <Route path="/candidate/my-profile" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateProfile />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/profile" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateProfile />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/upload-resume" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateUploadResume />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/resume" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateResume />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/resume-analysis" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateResumeAnalysis />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/jobs" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateJobs />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/jobs/:id" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateJobDetails />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/applied-jobs" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateAppliedJobs />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/saved-jobs" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateSavedJobs />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/interview-schedule" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateInterviewSchedule />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/notifications" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateNotifications />
            </RoleProtectedRoute>
          } />
          <Route path="/candidate/settings" element={
            <RoleProtectedRoute allowedRoles={['CANDIDATE']}>
              <CandidateSettings />
            </RoleProtectedRoute>
          } />
        </Routes>
      </Router>
    </RecruiterProvider>
  );
}

export default App;