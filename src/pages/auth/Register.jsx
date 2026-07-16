import { Link } from 'react-router-dom';
import logo from '../../assets/logo_cropped.png';
import { ArrowRight, Sparkles, Building, User } from 'lucide-react';

export default function Register() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="max-w-md w-full mx-auto text-center">
        <Link to="/" className="inline-block">
          <img
            className="h-16 w-auto object-contain mx-auto"
            src={logo}
            alt="HireSense AI"
          />
        </Link>
        <h2 className="mt-8 font-display text-3xl font-extrabold text-primary tracking-tight">
          Choose your account type
        </h2>
        <p className="mt-2 text-sm text-foreground/70">
          Select how you want to use the HireSense AI platform
        </p>
      </div>

      {/* Main Selection Area */}
      <div className="max-w-4xl w-full mx-auto my-auto grid md:grid-cols-2 gap-8 py-8">
        
        {/* Recruiter Card */}
        <Link 
          to="/register/recruiter"
          className="group card-soft p-8 rounded-[2rem] border border-border/50 hover:border-primary/50 bg-surface/50 hover:bg-surface-strong/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-left transform hover:-translate-y-1"
        >
          <div>
            <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary grid place-items-center mb-6 group-hover:scale-110 transition-transform">
              <Building size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              I am a Recruiter
            </h3>
            <p className="mt-4 text-foreground/70 text-sm leading-relaxed">
              Post jobs, parse and screen candidate resumes with AI, rank matches, and streamline your hiring pipeline.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-2 text-primary font-medium text-sm">
            Sign up as Recruiter <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Candidate Card */}
        <Link 
          to="/register/candidate"
          className="group card-soft p-8 rounded-[2rem] border border-border/50 hover:border-primary/50 bg-surface/50 hover:bg-surface-strong/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-left transform hover:-translate-y-1"
        >
          <div>
            <div className="h-14 w-14 rounded-2xl bg-accent/10 text-accent grid place-items-center mb-6 group-hover:scale-110 transition-transform">
              <User size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              I am a Candidate
            </h3>
            <p className="mt-4 text-foreground/70 text-sm leading-relaxed">
              Upload your resume, build your professional profile, track application statuses, and discover AI-matched roles.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-2 text-accent font-medium text-sm">
            Sign up as Candidate <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

      </div>

      {/* Bottom Footer */}
      <div className="max-w-md w-full mx-auto text-center">
        <p className="text-sm text-foreground/70">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
