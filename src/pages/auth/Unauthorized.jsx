import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { getUserRole } from '../../utils/auth';

export default function Unauthorized() {
  const navigate = useNavigate();
  const userRole = getUserRole();

  const handleGoBack = () => {
    if (userRole === 'CANDIDATE') {
      navigate('/candidate/dashboard');
    } else if (userRole === 'ADMIN' || userRole === 'RECRUITER') {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="card-soft w-full max-w-md rounded-[2rem] border border-border/50 bg-surface/50 shadow-2xl p-8 text-center fade-up">
        <div className="h-16 w-16 rounded-full bg-destructive/10 text-destructive grid place-items-center mb-6 mx-auto">
          <ShieldAlert size={32} />
        </div>
        
        <h1 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
          403 - Access Denied
        </h1>
        
        <p className="mt-4 text-foreground/70 text-sm leading-relaxed">
          You do not have the required permissions to access this page. 
          If you believe this is an error, please contact your administrator.
        </p>

        <div className="mt-8">
          <button
            onClick={handleGoBack}
            className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all items-center gap-2"
          >
            <ArrowLeft size={16} />
            Go to Safety
          </button>
        </div>
      </div>
    </div>
  );
}
