import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Schedule a new interview (Recruiter).
 * 
 * @param {Object} data - Interview parameters (stage, mode, date, time, roundNumber, interviewerName, duration, meetingLink/venue).
 * @returns {Promise<Object>} The created interview object.
 */
export const scheduleInterview = async (data) => {
  console.log('SCHEDULE INTERVIEW REQUEST - Endpoint: /interviews\nPayload:', data);
  try {
    const response = await api.post('/interviews', data);
    console.log('SCHEDULE INTERVIEW RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to schedule interview';
    console.error('SCHEDULE INTERVIEW ERROR:\n', errorMessage, error.response?.data);
    throw error;
  }
};

/**
 * Fetch all interviews for a specific application (Recruiter).
 * 
 * @param {string|number} applicationId - Application ID.
 * @returns {Promise<Array>} List of interviews.
 */
export const getApplicationInterviews = async (applicationId) => {
  console.log(`GET APPLICATION INTERVIEWS REQUEST - Endpoint: /interviews/application/${applicationId}`);
  try {
    const response = await api.get(`/interviews/application/${applicationId}`);
    console.log('GET APPLICATION INTERVIEWS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch application interviews';
    console.error('GET APPLICATION INTERVIEWS ERROR:\n', errorMessage, error.response?.data);
    throw error;
  }
};

/**
 * Update an existing interview (Recruiter).
 * 
 * @param {string|number} id - Interview ID.
 * @param {Object} data - Updated interview fields.
 * @returns {Promise<Object>} The updated interview object.
 */
export const updateInterview = async (id, data) => {
  console.log(`UPDATE INTERVIEW REQUEST - Endpoint: /interviews/${id}\nPayload:`, data);
  try {
    const response = await api.patch(`/interviews/${id}`, data);
    console.log('UPDATE INTERVIEW RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to update interview';
    console.error('UPDATE INTERVIEW ERROR:\n', errorMessage, error.response?.data);
    throw error;
  }
};

/**
 * Delete/Cancel an interview (Recruiter).
 * 
 * @param {string|number} id - Interview ID.
 * @returns {Promise<Object>} Confirmation response.
 */
export const deleteInterview = async (id) => {
  console.log(`DELETE INTERVIEW REQUEST - Endpoint: /interviews/${id}`);
  try {
    const response = await api.delete(`/interviews/${id}`);
    console.log('DELETE INTERVIEW RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to delete interview';
    console.error('DELETE INTERVIEW ERROR:\n', errorMessage, error.response?.data);
    throw error;
  }
};

/**
 * Fetch all interviews for the logged-in candidate.
 * 
 * @returns {Promise<Array>} List of candidate interviews.
 */
export const getCandidateInterviews = async () => {
  console.log('GET CANDIDATE INTERVIEWS REQUEST - Endpoint: /candidate/interviews');
  try {
    const response = await api.get('/candidate/interviews');
    console.log('GET CANDIDATE INTERVIEWS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch candidate interviews';
    console.error('GET CANDIDATE INTERVIEWS ERROR:\n', errorMessage, error.response?.data);
    throw error;
  }
};
