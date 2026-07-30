import React, { useState, useEffect } from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import { UserCircle, Mail, Briefcase, Phone, Globe, Building2, MapPin, CheckCircle, ShieldAlert, AlertTriangle, RefreshCw, Save } from 'lucide-react';
import { useRecruiter } from '../../contexts/RecruiterContext';

export default function Profile() {
  const { recruiterProfile, fetchProfileData, updateProfile } = useRecruiter();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [retryTrigger, setRetryTrigger] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    phone: '',
    designation: '',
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

  useEffect(() => {
    let isMounted = true;
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        // Force-fetch fresh profile details on mount/retry
        const data = await fetchProfileData(true);
        const resolvedProfile = data?.recruiterProfile || data;
        if (isMounted && resolvedProfile) {
          setProfile(resolvedProfile);
          setFormData({
            phone: resolvedProfile.recruiter?.phone || '',
            designation: resolvedProfile.recruiter?.designation || '',
            company_name: resolvedProfile.company?.company_name || '',
            website: resolvedProfile.company?.website || '',
            industry: resolvedProfile.company?.industry || '',
            company_size: resolvedProfile.company?.company_size || '',
            address: resolvedProfile.company?.address || '',
            city: resolvedProfile.company?.city || '',
            state: resolvedProfile.company?.state || '',
            country: resolvedProfile.company?.country || '',
            logo_url: resolvedProfile.company?.logo_url || ''
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load profile details.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProfile();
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
    e.preventDefault();
    try {
      setSaving(true);
      setSuccessMsg('');
      const updated = await updateProfile(formData);
      setProfile(updated);
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.message || 'Failed to save profile details.');
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setRetryTrigger(prev => prev + 1);
  };

  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Your Profile</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Manage your recruiter details and company information.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid lg:grid-cols-[300px_1fr] gap-8 animate-pulse">
            <div className="h-96 bg-surface/50 rounded-3xl"></div>
            <div className="space-y-6">
              <div className="h-64 bg-surface/50 rounded-3xl"></div>
              <div className="h-64 bg-surface/50 rounded-3xl"></div>
            </div>
          </div>
        ) : error && !profile ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center gap-4 text-center max-w-md p-6 bg-surface rounded-2xl border border-destructive/20 shadow-lg">
              <AlertTriangle size={48} className="text-destructive" />
              <p className="text-sm text-foreground/70 leading-relaxed">{error}</p>
              <button 
                onClick={handleRetry} 
                className="flex items-center gap-2 btn-primary px-6 py-2 rounded-xl shadow-md"
              >
                <RefreshCw size={16} /> Retry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="grid lg:grid-cols-[300px_1fr] gap-8">
            {/* Sidebar View */}
            <div className="space-y-6">
              <section className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit">
                 <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary border border-primary/20 overflow-hidden">
                    {formData.logo_url ? (
                      <img src={formData.logo_url} alt="Logo" className="h-full w-full object-cover" />
                    ) : (
                      <UserCircle size={64} />
                    )}
                 </div>
                 <h2 className="text-xl font-semibold text-foreground">
                   {formData.designation || 'Recruiter'}
                 </h2>
                 <p className="text-sm text-foreground/60 mb-4">{profile?.recruiter?.email}</p>
                 
                 {profile?.company?.is_verified ? (
                   <span className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-semibold">
                     <CheckCircle size={14} /> Verified Company
                   </span>
                 ) : (
                   <span className="flex items-center gap-1.5 text-xs text-foreground/40 bg-surface-strong/40 border border-border/50 px-3 py-1 rounded-full font-semibold">
                     Unverified
                   </span>
                 )}
              </section>
            </div>

            {/* Form Editor */}
            <div className="space-y-6">
               {successMsg && (
                 <div className="fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-top-4">
                   <CheckCircle size={20} />
                   <span className="text-sm font-semibold">{successMsg}</span>
                 </div>
               )}

               <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-border/40 pb-4">
                     <UserCircle size={20} className="text-primary" /> Recruiter Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Designation</label>
                        <input
                          type="text"
                          name="designation"
                          value={formData.designation}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="e.g. Senior Recruiter"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Phone</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="e.g. +1 (555) 123-4567"
                        />
                     </div>
                  </div>
               </div>

               <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-border/40 pb-4">
                     <Building2 size={20} className="text-primary" /> Company Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Company Name</label>
                        <input
                          type="text"
                          name="company_name"
                          value={formData.company_name}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="Company Legal Name"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Company Logo URL</label>
                        <input
                          type="text"
                          name="logo_url"
                          value={formData.logo_url}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="https://example.com/logo.png"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Website URL</label>
                        <input
                          type="text"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="https://example.com"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Industry</label>
                        <input
                          type="text"
                          name="industry"
                          value={formData.industry}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="e.g. Software, Healthcare"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Company Size</label>
                        <select
                          name="company_size"
                          value={formData.company_size}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                        >
                          <option value="">Select Size</option>
                          <option value="1-10">1-10 employees</option>
                          <option value="11-50">11-50 employees</option>
                          <option value="51-200">51-200 employees</option>
                          <option value="201-500">201-500 employees</option>
                          <option value="501-1000">501-1000 employees</option>
                          <option value="1000+">1000+ employees</option>
                        </select>
                     </div>
                  </div>
               </div>

               <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-border/40 pb-4">
                     <MapPin size={20} className="text-primary" /> Address & Location
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="Street Address"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="City"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">State / Province</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="State"
                        />
                     </div>
                     <div>
                        <label className="text-sm font-semibold text-foreground/80 mb-2 block">Country</label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground focus:outline-none focus:border-primary transition-all text-sm"
                          placeholder="Country"
                        />
                     </div>
                  </div>
               </div>

               <div className="flex justify-end gap-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary py-3.5 px-8 rounded-xl font-semibold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  >
                    {saving ? (
                      <RefreshCw size={16} className="animate-spin" />
                    ) : (
                      <Save size={16} />
                    )}
                    Save Profile
                  </button>
               </div>
            </div>
          </form>
        )}
      </div>
    </RecruiterLayout>
  );
}

