import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { changePassword } from '../../services/authService';
import logo from '../../assets/logo_cropped.png';
import { ArrowLeft, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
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
    if (!formData.currentPassword.trim() || !formData.newPassword.trim()) {
      setError("All fields are required.");
      return false;
    }

    if (formData.newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return false;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match.");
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
      await changePassword({
        oldPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });
      setSuccess(true);
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setTimeout(() => {
        // Go back or to dashboard
        navigate(-1);
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || 'Failed to change password. Please verify your current password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="card-soft w-full max-w-md rounded-[2rem] border border-border/50 bg-surface/50 shadow-2xl p-8 fade-up">
        <div className="text-center mb-6">
          <img
            className="h-12 w-auto object-contain mx-auto mb-4"
            src={logo}
            alt="HireSense AI"
          />
          <h2 className="font-display text-2xl font-bold text-foreground">
            Change Password
          </h2>
          <p className="text-xs text-foreground/60 mt-1">
            Update your account security credentials
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl p-4 flex items-center gap-2">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}
          
          {success && (
            <div className="bg-primary/10 border border-primary/20 text-primary text-sm rounded-xl p-4 flex items-center gap-2">
              <CheckCircle2 size={18} className="shrink-0" />
              <span>Password updated successfully! Redirecting...</span>
            </div>
          )}

          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-foreground/80">
              Current Password
            </label>
            <div className="mt-1">
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                required
                value={formData.currentPassword}
                onChange={handleInputChange}
                className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-foreground/80">
              New Password
            </label>
            <div className="mt-1">
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                required
                value={formData.newPassword}
                onChange={handleInputChange}
                className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground/80">
              Confirm New Password
            </label>
            <div className="mt-1">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="appearance-none block w-full px-4 py-2.5 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <button
              type="submit"
              disabled={loading || success}
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all items-center gap-2"
            >
              <KeyRound size={16} />
              {loading ? 'Updating...' : 'Update Password'}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full flex justify-center py-3.5 px-4 border border-border rounded-full shadow-sm text-sm font-medium text-foreground/75 bg-transparent hover:bg-surface-strong transition-all items-center gap-2"
            >
              <ArrowLeft size={16} />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
