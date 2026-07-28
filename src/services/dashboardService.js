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

/**
 * Fetch Candidate Dashboard data.
 * Returns the full dashboard payload (candidate, resume, stats, recommendedJobs, etc.)
 * NOTE: We intentionally do NOT use mapResponse here because the dashboard response
 * contains multiple top-level keys (candidate, resume, stats, ...) and mapResponse
 * would incorrectly extract only the `candidate` key.
 * 
 * @returns {Promise<Object>} The full dashboard data object.
 */
export const getCandidateDashboard = async () => {
  console.log('GET CANDIDATE DASHBOARD REQUEST - Endpoint: /candidate/dashboard');
  try {
    const response = await api.get('/candidate/dashboard');
    console.log('GET CANDIDATE DASHBOARD RESPONSE:\n', response.data);
    // Extract from standard envelope: { success: true, data: { candidate, resume, stats, ... } }
    const body = response.data;
    if (body && body.success && body.data) {
      return body.data;
    }
    return body;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to fetch dashboard';
    console.error('GET CANDIDATE DASHBOARD ERROR:\n', errorMessage, error.response?.data);
    throw new Error(errorMessage);
  }
};

export const getDashboardInterviews = async () => {
  console.log('GET DASHBOARD INTERVIEWS REQUEST - Endpoint: /dashboard/interviews');
  try {
    const response = await api.get('/dashboard/interviews');
    console.log('GET DASHBOARD INTERVIEWS RESPONSE:\n', response.data);
    return response.data;
  } catch (error) {
    console.error('GET DASHBOARD INTERVIEWS ERROR:\n', error.message);
    if (error.response?.status === 404) {
      console.log('GET DASHBOARD INTERVIEWS 404 - Falling back to /dashboard/interviews-breakdown');
      try {
        const responseBreakdown = await api.get('/dashboard/interviews-breakdown');
        console.log('GET DASHBOARD INTERVIEWS BREAKDOWN RESPONSE:\n', responseBreakdown.data);
        return responseBreakdown.data;
      } catch (fallbackError) {
        console.error('FALLBACK ERROR:\n', fallbackError.message);
        throw fallbackError;
      }
    }
    throw error;
  }
};
