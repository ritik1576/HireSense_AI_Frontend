import api from '../api/axios.js';

export const registerUser = async (data) => {
  console.log('REGISTER REQUEST - Endpoint: /auth/register\nPayload:', data);
  try {
    const response = await api.post('/auth/register', data);
    console.log('REGISTER RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('REGISTER ERROR:\n', error.message);
    console.error('REGISTER ERROR RESPONSE:\n', error.response?.data);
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
