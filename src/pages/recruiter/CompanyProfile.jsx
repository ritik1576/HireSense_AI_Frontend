import React, { useState, useEffect } from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { useRecruiter } from '../../contexts/RecruiterContext';
import { 
  Building2, Save, MapPin, Globe, FileText, CheckCircle, 
  AlertTriangle, RefreshCw, Phone, User, Mail, ShieldAlert, CheckCircle2
} from 'lucide-react';

export default function CompanyProfile() {
  const { recruiterProfile, fetchProfileData, updateProfile } = useRecruiter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  // Editable Form State
  const [formData, setFormData] = useState({
    // Recruiter fields (for updating)
    phone: '',
    designation: '',
    // Company fields
    company_name: '',
    website: '',
    industry: '',
    company_size: '',
    address: '',
    city: '',
    state: '',
    country: '',
    logo_url: ''
  });

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        // Force refresh from live backend on page load or manual retry
        const data = await fetchProfileData(true);
        const profile = data?.recruiterProfile || data;

        if (isMounted && profile) {
          setFormData({
            phone: profile.recruiter?.phone || '',
            designation: profile.recruiter?.designation || '',
            company_name: profile.company?.company_name || '',
            website: profile.company?.website || '',
            industry: profile.company?.industry || '',
            company_size: profile.company?.company_size || '',
            address: profile.company?.address || '',
            city: profile.company?.city || '',
            state: profile.company?.state || '',
            country: profile.company?.country || '',
            logo_url: profile.company?.logo_url || ''
          });
        }
      } catch (err) {
        console.error('Error fetching company profile:', err);
        if (isMounted) {
          setError(err.message || 'Failed to fetch company profile.');
          showToast('error', err.message || 'Failed to fetch company profile.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadProfile();
    return () => { isMounted = false; };
  }, [retryTrigger, fetchProfileData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    try {
      setSaving(true);
      setError(null);
      
      // Update data via backend
      const updated = await updateProfile(formData);
      
      // Trigger context re-evaluation
      await fetchProfileData(true);
      
      showToast('success', 'Company profile saved successfully!');
    } catch (err) {
      console.error('Error saving company profile:', err);
      showToast('error', err.message || 'Failed to save company profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  // Safe helper to render placeholders
  const displayVal = (val) => {
    return val && String(val).trim() !== '' ? val : 'Not Available';
  };

  // Loading skeleton
  if (loading) {
    return (
      <RecruiterLayout>
        <PageContainer>
          <div className="space-y-6 animate-pulse">
            <div className="h-32 bg-surface/50 rounded-3xl"></div>
            <div className="grid md:grid-cols-[250px_1fr] gap-8">
              <div className="h-64 bg-surface/50 rounded-3xl"></div>
              <div className="space-y-6">
                <div className="h-48 bg-surface/50 rounded-3xl"></div>
                <div className="h-48 bg-surface/50 rounded-3xl"></div>
              </div>
            </div>
          </div>
        </PageContainer>
      </RecruiterLayout>
    );
  }

  // Error state
  if (error && !recruiterProfile) {
    return (
      <RecruiterLayout>
        <PageContainer>
          <div className="flex flex-col items-center justify-center p-12 bg-surface/50 rounded-3xl border border-destructive/20 text-center">
            <AlertTriangle className="text-destructive mb-4" size={48} />
            <h3 className="font-semibold text-lg text-foreground mb-1">Failed to Load Profile</h3>
            <p className="text-sm text-foreground/60 max-w-sm mb-4">{error}</p>
            <button onClick={handleRetry} className="flex items-center gap-2 btn-primary py-2 px-6 rounded-xl text-sm font-semibold">
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        </PageContainer>
      </RecruiterLayout>
    );
  }

  // Empty state if profile details are missing
  if (!recruiterProfile) {
    return (
      <RecruiterLayout>
        <PageContainer>
          <div className="flex flex-col items-center justify-center p-16 bg-surface/30 rounded-3xl border border-border/50 text-center">
            <Building2 className="text-primary/45 mb-4" size={56} />
            <h3 className="font-semibold text-lg text-foreground mb-1">No Profile Found</h3>
            <p className="text-sm text-foreground/60 max-w-sm">Please register your recruiter profile first.</p>
          </div>
        </PageContainer>
      </RecruiterLayout>
    );
  }

  const profile = recruiterProfile;
  const fullName = profile.recruiter ? `${profile.recruiter.first_name || ''} ${profile.recruiter.last_name || ''}`.trim() : '';

  return (
    <RecruiterLayout>
      <PageContainer>
        <PageHeader 
          title="Company Profile" 
          subtitle="Keep your company info and workspace branding up to date." 
          action={
            <ActionButton 
              variant="primary" 
              icon={Save} 
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </ActionButton>
          }
        />

        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          {/* Sidebar / Left Column */}
          <div className="space-y-6">
            {/* Logo Card */}
            <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit space-y-4">
              {profile.company?.logo_url ? (
                <img 
                  src={profile.company.logo_url} 
                  alt={profile.company.company_name || 'Company'} 
                  className="h-32 w-32 object-contain rounded-2xl bg-surface border border-border/40 p-2"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center text-primary border border-primary/20">
                  <Building2 size={48} />
                </div>
              )}
              <div>
                <h3 className="font-semibold text-lg">{displayVal(profile.company?.company_name)}</h3>
                <p className="text-xs text-foreground/50 mt-1">{displayVal(profile.company?.industry)}</p>
                {profile.company?.verified_status === 'VERIFIED' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full mt-2 font-medium">
                    <CheckCircle2 size={12} /> Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-foreground/50 bg-surface-strong/50 px-2.5 py-0.5 rounded-full mt-2 font-medium">
                    <ShieldAlert size={12} /> Pending Verification
                  </span>
                )}
              </div>
            </div>

            {/* Recruiter Details Card */}
            <div className="card-soft rounded-3xl p-6 bg-surface/50 border border-border/50 space-y-4">
              <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-wider border-b border-border/40 pb-2">Recruiter Contact</h4>
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <User size={16} className="text-primary/70 shrink-0" />
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-foreground/50 font-bold uppercase leading-none">Full Name</p>
                    <p className="text-sm font-medium text-foreground truncate mt-1">{displayVal(fullName)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-primary/70 shrink-0" />
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-foreground/50 font-bold uppercase leading-none">Email Address</p>
                    <p className="text-sm font-medium text-foreground truncate mt-1">{displayVal(profile.recruiter?.user?.email)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-primary/70 shrink-0" />
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-foreground/50 font-bold uppercase leading-none">Phone Number</p>
                    <p className="text-sm font-medium text-foreground truncate mt-1">{displayVal(profile.recruiter?.phone)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-primary/70 shrink-0" />
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-foreground/50 font-bold uppercase leading-none">Designation</p>
                    <p className="text-sm font-medium text-foreground truncate mt-1">{displayVal(profile.recruiter?.designation)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form / Right Column */}
          <form onSubmit={handleSave} className="space-y-6">
            <SectionCard title="Corporate Details" subtitle="Enter your corporate entity details here.">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Company Legal Name</label>
                    <input 
                      type="text" 
                      name="company_name"
                      value={formData.company_name}
                      onChange={handleInputChange}
                      placeholder="e.g. Acme Corp Solutions"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Website Link</label>
                    <input 
                      type="text" 
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="e.g. https://acme.org"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Industry</label>
                    <input 
                      type="text" 
                      name="industry"
                      value={formData.industry}
                      onChange={handleInputChange}
                      placeholder="e.g. Software & Tech"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Company Size</label>
                    <input 
                      type="text" 
                      name="company_size"
                      value={formData.company_size}
                      onChange={handleInputChange}
                      placeholder="e.g. 50-100 Employees"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Logo URL</label>
                    <input 
                      type="text" 
                      name="logo_url"
                      value={formData.logo_url}
                      onChange={handleInputChange}
                      placeholder="e.g. https://url-to-logo.png"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Location & Address" subtitle="Specify company headquarters address.">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Office Address</label>
                  <input 
                    type="text" 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street Address, Suite No."
                    className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">City</label>
                    <input 
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="City"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">State / Region</label>
                    <input 
                      type="text" 
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="State"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-foreground/80">Country</label>
                    <input 
                      type="text" 
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="Country"
                      className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary transition-colors" 
                    />
                  </div>
                </div>
              </div>
            </SectionCard>
          </form>
        </div>
      </PageContainer>

      {/* Success/Error Toast notification */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 p-4 rounded-xl shadow-lg border flex items-center gap-3 animate-fade-in ${
          toast.type === 'success' 
            ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
            : 'bg-destructive/15 text-destructive border-destructive/20'
        }`}>
          {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertTriangle size={20} />}
          <span className="font-semibold text-sm">{toast.message}</span>
        </div>
      )}
    </RecruiterLayout>
  );
}
