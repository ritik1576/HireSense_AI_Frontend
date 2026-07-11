import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/authService';
import logo from '../assets/logo_cropped.png';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companySize, setCompanySize] = useState('1-50');
  const [industry, setIndustry] = useState('');
  const [roleName, setRoleName] = useState('RECRUITER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      await registerUser({ email, password, roleName });
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'Failed to register. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:w-1/2 xl:w-5/12 lg:px-20 xl:px-24 overflow-y-auto">
        <div className="mx-auto w-full max-w-sm lg:w-96 my-auto">
          <div>
            <Link to="/">
              <img
                className="h-16 w-auto object-contain object-left"
                src={logo}
                alt="HireSense AI"
              />
            </Link>
            <h2 className="mt-8 font-display text-3xl font-extrabold text-primary tracking-tight">
              Create your HireSense account
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Start building smarter hiring workflows with AI
            </p>
          </div>

          <div className="mt-8">
            <div className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl p-4 flex items-start">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="bg-primary/10 border border-primary/20 text-primary text-sm rounded-xl p-4 flex items-start">
                    Registration successful! Redirecting to login...
                  </div>
                )}
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground/90">
                    Work Email
                  </label>
                  <div className="mt-2">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="password" className="block text-sm font-medium text-foreground/90">
                    Password
                  </label>
                  <div className="mt-2">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground/90">
                    Confirm Password
                  </label>
                  <div className="mt-2">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="companyName" className="block text-sm font-medium text-foreground/90">
                    Company Name
                  </label>
                  <div className="mt-2">
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      placeholder="Acme Corp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="companySize" className="block text-sm font-medium text-foreground/90">
                      Company Size
                    </label>
                    <div className="mt-2 relative">
                      <select
                        id="companySize"
                        name="companySize"
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      >
                        <option value="1-50">1-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-1000">201-1000 employees</option>
                        <option value="1000+">1000+ employees</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-foreground/60">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label htmlFor="industry" className="block text-sm font-medium text-foreground/90">
                      Industry
                    </label>
                    <div className="mt-2">
                      <input
                        id="industry"
                        name="industry"
                        type="text"
                        required
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                        placeholder="Technology"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="role" className="block text-sm font-medium text-foreground/90">
                    Role
                  </label>
                  <div className="mt-2 relative">
                    <select
                      id="role"
                      name="role"
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                    >
                      <option value="RECRUITER">Recruiter</option>
                      <option value="HIRING_MANAGER">Hiring Manager</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-foreground/60">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading || success}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all items-center gap-2 mt-4"
                  >
                    {loading ? 'Creating account...' : 'Create account'}
                    {!loading && <ArrowRight size={16} />}
                  </button>
                </div>
                
                <div className="text-center mt-4">
                  <p className="text-sm text-foreground/70">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
                      Sign in
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Premium visual */}
      <div className="hidden lg:block relative w-full flex-1 bg-surface overflow-hidden">
        <div className="absolute inset-0 h-full w-full object-cover">
           <div className="absolute inset-0 bg-surface-strong/60 blur-3xl opacity-50" />
           <div className="h-full w-full flex items-center justify-center p-16">
              <div className="card-soft w-full max-w-2xl aspect-[4/3] rounded-[2rem] border border-border/50 shadow-2xl relative overflow-hidden flex flex-col justify-center items-center p-12 text-center fade-up" style={{ animationDelay: "120ms" }}>
                 <div className="h-14 w-14 rounded-full bg-accent text-accent-foreground grid place-items-center mb-6 shadow-lg">
                    <Sparkles size={24} />
                 </div>
                 <h3 className="font-display text-4xl text-primary leading-tight">
                    Hire the top 1% <br/> without the guesswork.
                 </h3>
                 <p className="mt-6 text-foreground/70 text-lg leading-relaxed max-w-md mx-auto">
                    Access parsed resumes, ranked candidates, and actionable match insights all in one intelligent interface.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
