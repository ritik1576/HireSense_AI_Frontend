import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../assets/logo_cropped.png';
import { ArrowRight, Sparkles } from 'lucide-react';
import { registerCandidate, loginUser } from '../../services/authService';

export default function CandidateRegister() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    highestQualification: '',
    experience: '',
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
    const requiredFields = ['fullName', 'email', 'phoneNumber', 'highestQualification', 'experience', 'password'];
    for (const field of requiredFields) {
      if (!formData[field].trim()) {
        setError(`${field.replace(/([A-Z])/g, ' $1')} is required.`);
        return false;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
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

    try {
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phone: formData.phoneNumber.trim(),
        experience: Number(formData.experience),
        highestQualification: formData.highestQualification.trim()
      };

      await registerCandidate(payload);

      setSuccess(true);
      
      try {
        const loginResponse = await loginUser({
          email: payload.email,
          password: payload.password
        });
        
        const apiData = loginResponse?.data || loginResponse;
        const token = apiData?.accessToken;
        const refreshToken = apiData?.refreshToken;
        const userData = apiData?.user;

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
          navigate('/candidate/dashboard');
        } else {
          console.log("LOGIN RESPONSE", loginResponse);
          setError("Failed to auto-login after registration.");
        }
      } catch (loginErr) {
        console.log("LOGIN RESPONSE ERROR", loginErr.response?.data || loginErr);
        setError(loginErr.response?.data?.message || loginErr.message || "Auto-login failed.");
      }

    } catch (err) {
      console.error("REGISTER ERROR", err);
      setError(err.response?.data?.message || err.message || "Registration failed.");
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
              Candidate Registration
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Create your profile and start applying to matched jobs.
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
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground/90">
                    Email Address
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
                      placeholder="john.doe@example.com"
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
                  <label htmlFor="highestQualification" className="block text-sm font-medium text-foreground/90">
                    Highest Qualification
                  </label>
                  <div className="mt-1">
                    <input
                      id="highestQualification"
                      name="highestQualification"
                      type="text"
                      required
                      value={formData.highestQualification}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="B.S. in Computer Science"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-foreground/90">
                    Experience (Years)
                  </label>
                  <div className="mt-1">
                    <input
                      id="experience"
                      name="experience"
                      type="text"
                      required
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g. 3 years"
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
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-accent-foreground bg-accent hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed transition-all items-center gap-2 mt-4"
                  >
                    {loading ? 'Registering...' : 'Register Profile'}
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
                    Get matched with your <br/> dream opportunities.
                 </h3>
                 <p className="mt-6 text-foreground/70 text-lg leading-relaxed max-w-md mx-auto">
                    Submit your credentials and qualification profile to let our neural networks find corresponding recruiter roles that match your skill set.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
