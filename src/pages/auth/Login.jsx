import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import logo from '../../assets/logo_cropped.png';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      console.log("EMAIL:", email);
      console.log("PASSWORD:", password);
      const response = await loginUser({ email, password });
      console.log("LOGIN RESPONSE", response);
      
      const apiData = response?.data || response;
      const token = apiData?.accessToken;
      const refreshToken = apiData?.refreshToken;
      const userData = apiData?.user;

      console.log("ACCESS TOKEN", token);
      console.log("USER", userData);
      
      if (token) {
        localStorage.setItem('accessToken', token);
        if (refreshToken) {
          localStorage.setItem('refreshToken', refreshToken);
        }
        
        if (userData) {
          localStorage.setItem('user', JSON.stringify(userData));
          const roleName = userData?.role?.name || userData?.role;
          if (roleName) {
            localStorage.setItem('userRole', roleName);
          }
        }
        
        const userRole = userData?.role?.name || userData?.role || localStorage.getItem('userRole');
        if (userRole === 'CANDIDATE') {
          navigate('/candidate/dashboard');
        } else if (userRole === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (userRole === 'RECRUITER') {
          navigate('/dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        if (userData) {
           navigate('/dashboard');
        } else {
           setError("Invalid response from server. Missing access token.");
        }
      }
    } catch (err) {
      console.error("LOGIN CATCH ERROR", err);
      setError(
        err.response?.data?.message || err.response?.data?.error || err.message || 'Failed to login.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:w-1/2 xl:w-5/12 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div>
            <Link to="/">
              <img
                className="h-16 w-auto object-contain object-left"
                src={logo}
                alt="HireSense AI"
              />
            </Link>
            <h2 className="mt-8 font-display text-3xl font-extrabold text-primary tracking-tight">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-primary hover:text-primary/80 transition-colors">
                Create account
              </Link>
            </p>
          </div>

          <div className="mt-8">
            <div className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl p-4 flex items-start">
                    {error}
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
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="appearance-none block w-full px-4 py-3 border border-border rounded-xl shadow-sm placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-primary focus:ring-primary border-border rounded bg-background"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-foreground/80">
                      Remember me
                    </label>
                  </div>

                  <div className="text-sm">
                    <a href="#" className="font-medium text-primary hover:text-primary/80 transition-colors">
                      Forgot your password?
                    </a>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all items-center gap-2"
                  >
                    {loading ? 'Signing in...' : 'Sign in'}
                    {!loading && <ArrowRight size={16} />}
                  </button>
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
                 
                 <div className="mt-12 bg-background/50 backdrop-blur-md rounded-2xl p-6 border border-border/50 shadow-sm max-w-sm w-full mx-auto text-left flex items-start gap-4 transform transition hover:-translate-y-1 hover:shadow-md duration-300">
                    <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                       <Sparkles size={20} />
                    </div>
                    <div>
                       <h4 className="text-sm font-semibold text-foreground">AI Insight</h4>
                       <p className="text-xs text-foreground/70 mt-1">Our models analyze over 50+ data points per resume to ensure the perfect candidate match for your roles.</p>
                    </div>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
