import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { getProfile } from '../services/authService';
import { getRecruiterProfile, updateRecruiterProfile as apiUpdateRecruiterProfile } from '../services/recruiterService';

const RecruiterContext = createContext(null);

export const RecruiterProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [recruiterProfile, setRecruiterProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const userRef = useRef(null);
  const recruiterProfileRef = useRef(null);
  const fetchPromiseRef = useRef(null);

  const setUserAndRef = (val) => {
    userRef.current = val;
    setUser(val);
  };

  const setRecruiterProfileAndRef = (val) => {
    recruiterProfileRef.current = val;
    setRecruiterProfile(val);
  };

  const fetchProfileData = useCallback(async (force = false) => {
    // If already fetching, return the existing promise to prevent duplicate concurrent calls
    if (fetchPromiseRef.current) {
      return fetchPromiseRef.current;
    }

    if (!force && userRef.current && recruiterProfileRef.current) {
      return { user: userRef.current, recruiterProfile: recruiterProfileRef.current };
    }

    const fetchPromise = (async () => {
      setLoading(true);
      setError(null);
      try {
        const [userRes, recruiterRes] = await Promise.all([
          getProfile(),
          getRecruiterProfile()
        ]);

        const parsedUser = userRes?.user || userRes?.data || userRes;
        const parsedProfile = recruiterRes;

        setUserAndRef(parsedUser);
        setRecruiterProfileAndRef(parsedProfile);
        return { user: parsedUser, recruiterProfile: parsedProfile };
      } catch (err) {
        console.error('Error fetching recruiter context data:', err);
        setError(err.message || 'Failed to load profile context data');
        throw err;
      } finally {
        setLoading(false);
        fetchPromiseRef.current = null;
      }
    })();

    fetchPromiseRef.current = fetchPromise;
    return fetchPromise;
  }, []);

  const updateProfile = useCallback(async (formData) => {
    setLoading(true);
    try {
      const updated = await apiUpdateRecruiterProfile(formData);
      setRecruiterProfileAndRef(updated);
      // Also sync user information if anything relevant returned
      if (updated?.recruiter?.email) {
        setUserAndRef(userRef.current ? { ...userRef.current, email: updated.recruiter.email } : null);
      }
      return updated;
    } catch (err) {
      console.error('Error updating recruiter profile:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearCache = useCallback(() => {
    setUserAndRef(null);
    setRecruiterProfileAndRef(null);
    setError(null);
  }, []);

  return (
    <RecruiterContext.Provider value={{
      user,
      recruiterProfile,
      loading,
      error,
      fetchProfileData,
      updateProfile,
      clearCache
    }}>
      {children}
    </RecruiterContext.Provider>
  );
};

export const useRecruiter = () => {
  const context = useContext(RecruiterContext);
  if (!context) {
    throw new Error('useRecruiter must be used within a RecruiterProvider');
  }
  return context;
};
