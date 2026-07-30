import api from '../api/axios.js';
import { mapResponse } from '../utils/responseMapper.js';

/**
 * Upload a candidate's resume.
 * 
 * @param {File} file - The file object to upload.
 * @returns {Promise<Object>} The response payload with resume metadata.
 */
export const uploadResume = async (file) => {
  console.log('UPLOAD RESUME REQUEST - Endpoint: /resumes/upload');
  try {
    const formData = new FormData();
    // Requirements: Field name must be "resume"
    formData.append('resume', file);

    const response = await api.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log('UPLOAD RESUME RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to upload resume';
    console.error('UPLOAD RESUME ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Fetch resumes belonging to the logged-in candidate.
 * 
 * @returns {Promise<Array>} List of resumes.
 */
export const getMyResumes = async () => {
  console.log('GET MY RESUMES REQUEST - Endpoint: /resumes');
  try {
    const response = await api.get('/resumes');
    console.log('GET MY RESUMES RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch resumes';
    console.error('GET MY RESUMES ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

/**
 * Delete a specific resume by ID.
 * 
 * @param {string|number} id - Resume ID.
 * @returns {Promise<Object>} Response confirmation.
 */
export const deleteResume = async (id) => {
  console.log(`DELETE RESUME REQUEST - Endpoint: /resumes/${id}`);
  try {
    const response = await api.delete(`/resumes/${id}`);
    console.log('DELETE RESUME RESPONSE:\n', response.data);
    return mapResponse(response);
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to delete resume';
    console.error('DELETE RESUME ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};
