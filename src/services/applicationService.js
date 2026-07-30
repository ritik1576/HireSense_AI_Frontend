import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Submit a new application for a job.
 * 
 * @param {string|number} jobId - Job ID to apply to.
 * @param {string|number} resumeId - Candidate's resume ID to attach.
 * @returns {Promise<Object>} The created application object or confirmation payload.
 */
export const applyForJob = async (jobId, resumeId) => {
  console.log(`APPLY FOR JOB REQUEST - Endpoint: /jobs/${jobId}/apply\nResume ID:`, resumeId);
  try {
    // Requirements: backend expects resume_id in body
    const response = await api.post(`/jobs/${jobId}/apply`, { resume_id: resumeId });
    console.log('APPLY FOR JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to apply for job';
    console.error('APPLY FOR JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch all applications submitted by the logged-in candidate.
 * 
 * @returns {Promise<Array>} List of candidate applications.
 */
export const getMyApplications = async () => {
  console.log('GET MY APPLICATIONS REQUEST - Endpoint: /applications/my');
  try {
    const response = await api.get('/applications/my');
    console.log('GET MY APPLICATIONS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch my applications';
    console.error('GET MY APPLICATIONS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch all applications for a specific job (for recruiters).
 * 
 * @param {string|number} jobId - Job ID.
 * @returns {Promise<Object>} Details of the job and list of its applications.
 */
export const getJobApplications = async (jobId, params = {}) => {
  console.log(`GET JOB APPLICATIONS REQUEST - Endpoint: /jobs/${jobId}/applications`, params);
  try {
    const response = await api.get(`/jobs/${jobId}/applications`, { params });
    console.log('GET JOB APPLICATIONS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch job applications';
    console.error('GET JOB APPLICATIONS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Update the status of a specific job application (for recruiters).
 * 
 * @param {string|number} applicationId - Application ID.
 * @param {string} status - New application status (e.g. APPLIED, SHORTLISTED, REJECTED, HIRED, INTERVIEW).
 * @returns {Promise<Object>} Response confirmation object.
 */
export const updateApplicationStatus = async (applicationId, status) => {
  console.log(`UPDATE APPLICATION STATUS REQUEST - Endpoint: /applications/${applicationId}/status\nStatus:`, status);
  try {
    // Requirements: backend expects status in body
    const response = await api.patch(`/applications/${applicationId}/status`, { status });
    console.log('UPDATE APPLICATION STATUS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to update application status';
    console.error('UPDATE APPLICATION STATUS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch detailed application info (for recruiters).
 * 
 * @param {string|number} applicationId - Application ID.
 * @returns {Promise<Object>} The application details.
 */
export const getApplicationDetails = async (applicationId) => {
  console.log(`GET APPLICATION DETAILS REQUEST - Endpoint: /applications/${applicationId}`);
  try {
    const response = await api.get(`/applications/${applicationId}`);
    console.log('GET APPLICATION DETAILS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch application details';
    console.error('GET APPLICATION DETAILS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};
