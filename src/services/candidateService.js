import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Fetch candidate profile for the logged-in candidate.
 * 
 * @returns {Promise<Object>} The normalized candidate profile object.
 */
export const getCandidateProfile = async () => {
  console.log('GET CANDIDATE PROFILE REQUEST - Endpoint: /candidate/profile');
  try {
    const response = await api.get('/candidate/profile');
    console.log('GET CANDIDATE PROFILE RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch candidate profile';
    console.error('GET CANDIDATE PROFILE ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Update candidate profile for the logged-in candidate.
 * 
 * @param {Object} data - Profile fields to update (phone, experience, highestQualification, skills).
 * @returns {Promise<Object>} The normalized updated candidate profile object.
 */
export const updateCandidateProfile = async (data) => {
  console.log('UPDATE CANDIDATE PROFILE REQUEST - Endpoint: /candidate/profile\nPayload:', data);
  try {
    const response = await api.put('/candidate/profile', data);
    console.log('UPDATE CANDIDATE PROFILE RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to update candidate profile';
    console.error('UPDATE CANDIDATE PROFILE ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};
