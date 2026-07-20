/**
 * Normalizes backend responses so the UI doesn't depend on backend nesting.
 * Extracts the core resource data from standard backend response envelopes.
 * 
 * @param {Object} response - Axios response object or response data
 * @returns {*} The normalized resource data (e.g., job, jobs, candidate, resume)
 */
export const mapResponse = (response) => {
  if (!response) return null;

  // In Axios, response.data contains the response payload from the server.
  // Standard backend response structure: { success: true, message: '...', data: ... }
  // So response.data.data will hold the actual resource/payload.
  const body = response.data !== undefined ? response.data : response;

  if (body === null || body === undefined) {
    return body;
  }

  // Case 1: Standardized API response format { success: true, message: '...', data: { ... } }
  if (body && typeof body === 'object' && body.success === true && 'data' in body) {
    const payload = body.data;
    if (payload && typeof payload === 'object') {
      if ('jobs' in payload) return payload.jobs;
      if ('job' in payload) return payload.job;
      if ('candidate' in payload) return payload.candidate;
      if ('candidates' in payload) return payload.candidates;
      if ('resume' in payload) return payload.resume;
      if ('resumes' in payload) return payload.resumes;
      if ('applications' in payload) return payload.applications;
      if ('application' in payload) return payload.application;
      return payload;
    }
    return payload;
  }

  // Case 2: Response is direct resource data (no success/data envelope, e.g. res.json(job) or res.json(jobs))
  if (body && typeof body === 'object') {
    if ('jobs' in body) return body.jobs;
    if ('job' in body) return body.job;
    if ('candidate' in body) return body.candidate;
    if ('resume' in body) return body.resume;
    if ('applications' in body) return body.applications;
    return body;
  }

  return body;
};
