import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import ProfileHeader from '../../components/candidate/profile/ProfileHeader';
import PersonalInformation from '../../components/candidate/profile/PersonalInformation';
import ProfessionalInformation from '../../components/candidate/profile/ProfessionalInformation';
import SkillsSection from '../../components/candidate/profile/SkillsSection';
import ProfileActions from '../../components/candidate/profile/ProfileActions';
import EmptyState from '../../components/common/EmptyState';
import { cleanPhoneInput, isValidPhone } from '../../utils/validation';

import { getCandidateProfile, updateCandidateProfile } from '../../services/candidateService';
import { AlertCircle, CheckCircle, UserCircle } from 'lucide-react';

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [originalData, setOriginalData] = useState({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    currentLocation: '',
    highestQualification: '',
    experience: '',
    expectedSalary: '',
    skills: '',
    email: ''
  });
  
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [error, setError] = useState(null);
  const [isEmpty, setIsEmpty] = useState(false);

  const location = useLocation();
  console.log("[Profile Render] Current route:", location.pathname);
  console.log("[Profile Render] Component render - formData state:", formData);

  // Helper to map backend fields to frontend camelCase properties
  const mapBackendToFrontend = (data) => {
    if (!data) return {};

    // Fallback: If firstName and lastName are missing but fullName exists, split it
    let firstName = data.firstName || '';
    let lastName = data.lastName || '';
    if (!firstName && !lastName && data.fullName) {
      const parts = data.fullName.trim().split(/\s+/);
      firstName = parts[0] || '';
      lastName = parts.slice(1).join(' ') || '';
    }

    return {
      firstName: data.first_name || data.firstName || firstName,
      lastName: data.last_name || data.lastName || lastName,
      phone: data.phone || '',
      currentLocation: data.current_location || data.currentLocation || '',
      highestQualification: data.education_level || data.education || data.highestQualification || '',
      experience: data.experience_years !== undefined ? data.experience_years : (data.experience !== undefined ? data.experience : ''),
      expectedSalary: data.expected_ctc !== undefined ? data.expected_ctc : (data.expected_salary !== undefined ? data.expected_salary : (data.expectedSalary !== undefined ? data.expectedSalary : '')),
      skills: data.headline || data.skills || '',
      email: data.email || ''
    };
  };

  useEffect(() => {
    let isMounted = true;
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const profileData = await getCandidateProfile();
        console.log("[Profile Fetch] API response:", profileData);
        
        if (isMounted) {
          if (profileData) {
            const formatted = mapBackendToFrontend(profileData);
            console.log("[Profile Fetch] Mapped object:", formatted);
            setOriginalData(formatted);
            setFormData(formatted);
            setIsEmpty(false);
            
            // Re-validate phone number if pre-existing data has it wrong
            if (!isValidPhone(formatted.phone)) {
              setErrors((prev) => ({
                ...prev,
                phone: 'Please enter a valid 10-digit mobile number.'
              }));
            }
          } else {
            console.log("[Profile Fetch] API returned null/empty profile.");
            setIsEmpty(true);
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch candidate profile data.');
          showToast('error', err.message || 'Failed to fetch candidate profile data.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchProfile();
    return () => { isMounted = false; };
  }, []);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleFieldChange = (name, value) => {
    let cleanVal = value;
    if (name === 'phone') {
      cleanVal = cleanPhoneInput(value);
      
      // Auto-validate and immediately clear/update error message inline
      if (!isValidPhone(cleanVal)) {
        setErrors((prev) => ({
          ...prev,
          phone: 'Please enter a valid 10-digit mobile number.'
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          phone: null
        }));
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: cleanVal
    }));

    // Clear validation error when editing other fields
    if (name !== 'phone' && errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields check (excluding phone to handle custom phone error format)
    const required = ['firstName', 'lastName', 'currentLocation', 'highestQualification', 'experience', 'expectedSalary', 'skills'];
    required.forEach((field) => {
      const val = formData[field];
      if (val === undefined || val === null || String(val).trim() === '') {
        newErrors[field] = `${field.replace(/([A-Z])/g, ' $1')} is required.`;
      }
    });

    // Custom reusable phone validation
    if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    // Numeric validations
    if (formData.experience !== undefined && formData.experience !== '') {
      if (isNaN(Number(formData.experience)) || Number(formData.experience) < 0) {
        newErrors.experience = 'Experience must be a positive number.';
      }
    }

    if (formData.expectedSalary !== undefined && formData.expectedSalary !== '') {
      if (isNaN(Number(formData.expectedSalary)) || Number(formData.expectedSalary) < 0) {
        newErrors.expectedSalary = 'Expected salary must be a positive number.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setFormData(originalData);
    setErrors({});
    setIsEditMode(false);
    showToast('success', 'Changes reset successfully.');
  };

  const handleCancel = () => {
    setFormData(originalData);
    setErrors({});
    setIsEditMode(false);
  };

  const handleSave = async () => {
    if (!validateForm()) {
      showToast('error', 'Please resolve form validation errors.');
      return;
    }

    // Calculate only modified fields
    const modifiedFields = {};
    let hasChanges = false;

    Object.keys(formData).forEach((key) => {
      const origVal = originalData[key];
      const currentVal = formData[key];

      // Comparison check (handles numeric vs string checks elegantly)
      const origStr = origVal !== undefined && origVal !== null ? String(origVal).trim() : '';
      const currStr = currentVal !== undefined && currentVal !== null ? String(currentVal).trim() : '';

      if (origStr !== currStr) {
        hasChanges = true;
        // Map keys to match backend expected schema (both styles for maximum compatibility)
        if (key === 'experience') {
          modifiedFields.experience = Number(currentVal);
          modifiedFields.experience_years = Number(currentVal);
        } else if (key === 'expectedSalary') {
          modifiedFields.expectedSalary = Number(currentVal);
          modifiedFields.expected_salary = Number(currentVal);
          modifiedFields.expected_ctc = Number(currentVal);
        } else if (key === 'highestQualification') {
          modifiedFields.highestQualification = currentVal;
          modifiedFields.education_level = currentVal;
          modifiedFields.education = currentVal;
        } else if (key === 'skills') {
          modifiedFields.skills = currentVal;
          modifiedFields.headline = currentVal;
        } else if (key === 'firstName') {
          modifiedFields.firstName = currentVal;
          modifiedFields.first_name = currentVal;
        } else if (key === 'lastName') {
          modifiedFields.lastName = currentVal;
          modifiedFields.last_name = currentVal;
        } else if (key === 'currentLocation') {
          modifiedFields.currentLocation = currentVal;
          modifiedFields.current_location = currentVal;
        } else {
          modifiedFields[key] = currentVal;
        }
      }
    });

    if (!hasChanges) {
      showToast('success', 'No changes detected.');
      return;
    }

    try {
      setSaving(true);
      const result = await updateCandidateProfile(modifiedFields);
      if (result) {
        const formatted = mapBackendToFrontend(result);
        setOriginalData(formatted);
        setFormData(formatted);
        setIsEditMode(false);
        showToast('success', 'Candidate profile saved successfully!');
      }
    } catch (err) {
      showToast('error', err.message || 'An error occurred while updating the profile.');
    } finally {
      setSaving(false);
    }
  };

  const isDirty = Object.keys(formData).some((key) => {
    const origStr = originalData[key] !== undefined && originalData[key] !== null ? String(originalData[key]).trim() : '';
    const currStr = formData[key] !== undefined && formData[key] !== null ? String(formData[key]).trim() : '';
    return origStr !== currStr;
  });

  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Candidate Profile" 
          subtitle="Manage your personal contact info, career details, education, and skills." 
        />

        {/* Dynamic Toast System */}
        {toast && (
          <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${
            toast.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
              : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}>
            {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-semibold">{toast.message}</span>
          </div>
        )}

        {loading ? (
          /* Premium Loading Skeletons */
          <div className="space-y-8 animate-pulse pb-20">
            {/* Header Skeleton */}
            <div className="h-40 bg-surface-strong/30 rounded-3xl w-full"></div>
            {/* Form Skeleton */}
            <div className="grid lg:grid-cols-[1fr_380px] gap-8">
              <div className="space-y-6">
                <div className="h-[280px] bg-surface-strong/30 rounded-3xl w-full"></div>
                <div className="h-[280px] bg-surface-strong/30 rounded-3xl w-full"></div>
              </div>
              <div className="space-y-6">
                <div className="h-[200px] bg-surface-strong/30 rounded-3xl w-full"></div>
                <div className="h-[100px] bg-surface-strong/30 rounded-3xl w-full"></div>
              </div>
            </div>
          </div>
        ) : error ? (
          /* Error State View */
          <div className="card-soft rounded-3xl p-12 bg-destructive/5 border border-destructive/20 text-center flex flex-col items-center justify-center space-y-4">
            <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center text-destructive">
              <AlertCircle size={28} />
            </div>
            <h3 className="text-lg font-bold text-foreground">Failed to Load Profile</h3>
            <p className="text-sm text-foreground/60 max-w-sm">{error}</p>
            <button
              onClick={() => {
                setError(null);
                setLoading(true);
                window.location.reload();
              }}
              className="btn-primary py-2.5 px-5 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Retry Loading
            </button>
          </div>
        ) : isEmpty ? (
          /* Empty State View */
          <EmptyState
            icon={UserCircle}
            title="No Profile Found"
            description="You haven't set up your candidate profile yet. Let's create one now!"
            action={
              <button
                onClick={() => {
                  const userJson = localStorage.getItem('user');
                  let initialUser = {};
                  if (userJson) {
                    try {
                      initialUser = JSON.parse(userJson);
                    } catch (e) {}
                  }
                  
                  const parts = (initialUser.fullName || '').trim().split(/\s+/);
                  const firstName = parts[0] || '';
                  const lastName = parts.slice(1).join(' ') || '';
                  
                  const blankProfile = {
                    firstName: firstName,
                    lastName: lastName,
                    phone: initialUser.phone || '',
                    currentLocation: '',
                    highestQualification: initialUser.highestQualification || '',
                    experience: initialUser.experience !== undefined ? String(initialUser.experience) : '',
                    expectedSalary: '',
                    skills: '',
                    email: initialUser.email || ''
                  };
                  
                  setFormData(blankProfile);
                  setOriginalData({});
                  setIsEmpty(false);
                  setIsEditMode(true);
                }}
                className="btn-primary py-3 px-6 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer animate-pulse"
              >
                Create Profile
              </button>
            }
          />
        ) : (
          /* Main Profile Forms */
          <div className="space-y-8 pb-20 fade-up">
            {/* Profile Header Widget */}
            <ProfileHeader data={formData} />

            <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
              {/* Left Column - Core Fields */}
              <div className="space-y-8">
                <PersonalInformation 
                  data={formData} 
                  errors={errors} 
                  onChange={handleFieldChange} 
                  isEditMode={isEditMode}
                />

                <ProfessionalInformation 
                  data={formData} 
                  errors={errors} 
                  onChange={handleFieldChange} 
                  isEditMode={isEditMode}
                />
              </div>

              {/* Right Column - Secondary Settings/Skills */}
              <div className="space-y-8">
                <SkillsSection 
                  data={formData} 
                  errors={errors} 
                  onChange={handleFieldChange} 
                  isEditMode={isEditMode}
                />

                {/* Floating/Bottom Action Component */}
                <ProfileActions 
                  loading={saving} 
                  onSave={handleSave} 
                  onReset={handleReset} 
                  isDirty={isDirty} 
                  isSaveDisabled={!!errors.phone || !isValidPhone(formData.phone)}
                  isEditMode={isEditMode}
                  onEdit={() => setIsEditMode(true)}
                  onCancel={handleCancel}
                />
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </CandidateLayout>
  );
}
