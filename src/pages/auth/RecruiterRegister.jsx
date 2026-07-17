import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerRecruiter } from '../../services/authService';
import logo from '../../assets/logo_cropped.png';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function RecruiterRegister() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    companyEmail: '',
    phoneNumber: '',
    designation: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    // Check all required fields are filled
    const requiredFields = ['fullName', 'companyName', 'companyEmail', 'phoneNumber', 'designation', 'email', 'password'];
    for (const field of requiredFields) {
      if (!formData[field].trim()) {
        setError(`${field.replace(/([A-Z])/g, ' $1')} is required.`);
        return false;
      }
    }

    // Email format checks
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid work email.");
      return false;
    }
    if (!emailRegex.test(formData.companyEmail)) {
      setError("Please enter a valid company email.");
      return false;
    }

    // Password validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }

    // Phone validation
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      setError("Please enter a valid phone number.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validateForm()) return;

    setLoading(true);
    const { confirmPassword, ...payload } = formData;
    try {
      await registerRecruiter(payload);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'Failed to register recruiter. Please try again.'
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
              Recruiter Registration
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Start finding candidates and screening resumes with AI.
            </p>
          </div>

          <div className="mt-8">
            <div className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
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
                  <label htmlFor="fullName" className="block text-sm font-medium text-foreground/90">
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground text-sm"
                      placeholder="Jane Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-foreground/90">
                      Company Name
                    </label>
                    <div className="mt-1">
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Acme Corp"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="designation" className="block text-sm font-medium text-foreground/90">
                      Designation
                    </label>
                    <div className="mt-1">
                      <input
                        id="designation"
                        name="designation"
                        type="text"
                        required
                        value={formData.designation}
                        onChange={handleInputChange}
                        className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Talent Acquisition"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="companyEmail" className="block text-sm font-medium text-foreground/90">
                    Company Email
                  </label>
                  <div className="mt-1">
                    <input
                      id="companyEmail"
                      name="companyEmail"
                      type="email"
                      required
                      value={formData.companyEmail}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="hr@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-foreground/90">
                    Phone Number
                  </label>
                  <div className="mt-1">
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground/90">
                    Login Email
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-foreground/90">
                      Password
                    </label>
                    <div className="mt-1">
                      <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground/90">
                      Confirm Password
                    </label>
                    <div className="mt-1">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        required
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading || success}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all items-center gap-2 mt-4"
                  >
                    {loading ? 'Creating Recruiter account...' : 'Create Account'}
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
                 <div className="h-14 w-14 rounded-full bg-primary/10 text-primary grid place-items-center mb-6 shadow-lg">
                    <Sparkles size={24} />
                 </div>
                 <h3 className="font-display text-4xl text-primary leading-tight">
                    Powering recruiter workflows <br/> with state-of-the-art AI.
                 </h3>
                 <p className="mt-6 text-foreground/70 text-lg leading-relaxed max-w-md mx-auto">
                    Screen resumes, analyze missing skills, schedule interviews, and organize candidate status timelines in a unified recruiter console.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
