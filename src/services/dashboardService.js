import api from '../api/axios.js';

export const getDashboardStats = async () => {
  console.log('GET DASHBOARD STATS REQUEST - Endpoint: /dashboard/stats');
  try {
    const response = await api.get('/dashboard/stats');
    console.log('GET DASHBOARD STATS RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET DASHBOARD STATS ERROR:\n', error.message);
    console.error('GET DASHBOARD STATS ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const getDashboardPipeline = async () => {
  console.log('GET DASHBOARD PIPELINE REQUEST - Endpoint: /dashboard/pipeline');
  try {
    const response = await api.get('/dashboard/pipeline');
    console.log('GET DASHBOARD PIPELINE RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET DASHBOARD PIPELINE ERROR:\n', error.message);
    console.error('GET DASHBOARD PIPELINE ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const getRecentCandidates = async () => {
  console.log('GET RECENT CANDIDATES REQUEST - Endpoint: /dashboard/recent-candidates');
  try {
    const response = await api.get('/dashboard/recent-candidates');
    console.log('GET RECENT CANDIDATES RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET RECENT CANDIDATES ERROR:\n', error.message);
    console.error('GET RECENT CANDIDATES ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};

export const getDashboardPerformance = async () => {
  console.log('GET DASHBOARD PERFORMANCE REQUEST - Endpoint: /dashboard/performance');
  try {
    const response = await api.get('/dashboard/performance');
    console.log('GET DASHBOARD PERFORMANCE RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET DASHBOARD PERFORMANCE ERROR:\n', error.message);
    console.error('GET DASHBOARD PERFORMANCE ERROR RESPONSE:\n', error.response?.data);
    throw error;
  }
};
