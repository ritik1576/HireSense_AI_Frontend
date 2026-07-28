import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Fetch all open jobs (for candidates).
 * 
 * @returns {Promise<Array>} List of open jobs.
 */
export const getJobs = async () => {
  console.log('GET JOBS REQUEST - Endpoint: /jobs');
  try {
    const response = await api.get('/jobs');
    console.log('GET JOBS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch jobs';
    console.error('GET JOBS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch details of a single job.
 * 
 * @param {string|number} id - Job ID.
 * @returns {Promise<Object>} The job details object.
 */
export const getJob = async (id) => {
  console.log(`GET JOB REQUEST - Endpoint: /jobs/${id}`);
  try {
    const response = await api.get(`/jobs/${id}`);
    console.log('GET JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch job details';
    console.error('GET JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Create a new job posting (for recruiters).
 * 
 * @param {Object} data - Job payload details.
 * @returns {Promise<Object>} The created job object.
 */
export const createJob = async (data) => {
  console.log('CREATE JOB REQUEST - Endpoint: /jobs\nPayload:', data);
  try {
    const response = await api.post('/jobs', data);
    console.log('CREATE JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to create job';
    console.error('CREATE JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Update an existing job posting (for recruiters).
 * 
 * @param {string|number} id - Job ID.
 * @param {Object} data - Job details to update.
 * @returns {Promise<Object>} The updated job object.
 */
export const updateJob = async (id, data) => {
  console.log(`UPDATE JOB REQUEST - Endpoint: /jobs/${id}\nPayload:`, data);
  try {
    const response = await api.put(`/jobs/${id}`, data);
    console.log('UPDATE JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to update job';
    console.error('UPDATE JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Delete a job posting (for recruiters).
 * 
 * @param {string|number} id - Job ID.
 * @returns {Promise<Object|null>} Response body (typically 204 No Content, so returns empty).
 */
export const deleteJob = async (id) => {
  console.log(`DELETE JOB REQUEST - Endpoint: /jobs/${id}`);
  try {
    const response = await api.delete(`/jobs/${id}`);
    console.log('DELETE JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to delete job';
    console.error('DELETE JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch all jobs created by the logged-in recruiter.
 * 
 * @returns {Promise<Array>} List of recruiter's jobs.
 */
export const getMyJobs = async (params = {}) => {
  console.log('GET MY JOBS REQUEST - Endpoint: /jobs/my', params);
  try {
    const response = await api.get('/jobs/my', { params });
    console.log('GET MY JOBS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch my jobs';
    console.error('GET MY JOBS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch all jobs the candidate has applied to.
 * 
 * @returns {Promise<Array>} List of applied jobs.
 */
export const getAppliedJobs = async () => {
  console.log('GET APPLIED JOBS REQUEST - Endpoint: /jobs/applied');
  try {
    const response = await api.get('/jobs/applied');
    console.log('GET APPLIED JOBS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch applied jobs';
    console.error('GET APPLIED JOBS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch all saved jobs for the logged-in candidate.
 * 
 * @returns {Promise<Array>} List of saved jobs.
 */
export const getSavedJobs = async () => {
  console.log('GET SAVED JOBS REQUEST - Endpoint: /jobs/saved');
  try {
    const response = await api.get('/jobs/saved');
    console.log('GET SAVED JOBS RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch saved jobs';
    console.error('GET SAVED JOBS ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Save a job for the logged-in candidate.
 * 
 * @param {string|number} id - Job ID.
 * @returns {Promise<Object>} The saved job record or success message.
 */
export const saveJob = async (id) => {
  console.log(`SAVE JOB REQUEST - Endpoint: /jobs/${id}/save`);
  try {
    const response = await api.post(`/jobs/${id}/save`);
    console.log('SAVE JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to save job';
    console.error('SAVE JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Remove a saved job for the logged-in candidate.
 * 
 * @param {string|number} id - Job ID.
 * @returns {Promise<Object>} The response or success message.
 */
export const removeSavedJob = async (id) => {
  console.log(`REMOVE SAVED JOB REQUEST - Endpoint: /jobs/${id}/save`);
  try {
    const response = await api.delete(`/jobs/${id}/save`);
    console.log('REMOVE SAVED JOB RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to remove saved job';
    console.error('REMOVE SAVED JOB ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};
