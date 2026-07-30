import api from '../api/axios.js';

export const registerRecruiter = async (data) => {
  console.log('REGISTER RECRUITER REQUEST - Endpoint: /auth/register/recruiter\nPayload:', data);
  try {
    const response = await api.post('/auth/register/recruiter', data);
    console.log('REGISTER RECRUITER RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('REGISTER RECRUITER ERROR:\n', error.message);
    console.error('REGISTER RECRUITER ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const registerCandidate = async (payload) => {
  console.log("REGISTER PAYLOAD", payload);
  try {
    const response = await api.post('/auth/register/candidate', payload);
    console.log("REGISTER RESPONSE", response.data);
    return response.data;
  } catch (error) {
    console.error('REGISTER CANDIDATE ERROR:\n', error.message);
    console.error('REGISTER CANDIDATE ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const loginUser = async (data) => {
  console.log('LOGIN REQUEST - Endpoint: /auth/login\nPayload:', data);
  try {
    const response = await api.post('/auth/login', data);
    console.log('LOGIN RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('LOGIN ERROR:\n', error.message);
    console.error('LOGIN ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const getProfile = async () => {
  console.log('GET PROFILE REQUEST - Endpoint: /auth/profile');
  try {
    const response = await api.get('/auth/profile');
    console.log('GET PROFILE RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET PROFILE ERROR:\n', error.message);
    console.error('GET PROFILE ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const logoutUser = async () => {
  console.log('LOGOUT REQUEST - Endpoint: /auth/logout');
  const refreshToken = localStorage.getItem('refreshToken');
  try {
    // Logout from server
    await api.post('/auth/logout', { refreshToken });
  } catch (error) {
    console.error('LOGOUT ERROR:\n', error.message);
  } finally {
    // Clean up local storage in all scenarios
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
  }
};

export const changePassword = async (data) => {
  console.log('CHANGE PASSWORD REQUEST - Endpoint: /auth/change-password\nPayload:', data);
  try {
    const response = await api.post('/auth/change-password', data);
    console.log('CHANGE PASSWORD RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('CHANGE PASSWORD ERROR:\n', error.message);
    console.error('CHANGE PASSWORD ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};
