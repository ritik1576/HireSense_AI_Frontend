import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Fetch recruiter profile data (including company info).
 * 
 * @returns {Promise<Object>} The recruiter profile object.
 */
export const getRecruiterProfile = async () => {
  console.log('GET RECRUITER PROFILE REQUEST - Endpoint: /recruiter/profile');
  try {
    const response = await api.get('/recruiter/profile');
    console.log('GET RECRUITER PROFILE RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch recruiter profile';
    console.error('GET RECRUITER PROFILE ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Update recruiter profile data.
 * 
 * @param {Object} data - Profile fields to update (phone, designation, company_name, website, etc.)
 * @returns {Promise<Object>} The updated recruiter profile details.
 */
export const updateRecruiterProfile = async (data) => {
  console.log('UPDATE RECRUITER PROFILE REQUEST - Endpoint: /recruiter/profile\nPayload:', data);
  try {
    const response = await api.put('/recruiter/profile', data);
    console.log('UPDATE RECRUITER PROFILE RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to update recruiter profile';
    console.error('UPDATE RECRUITER PROFILE ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};
