export const getUser = () => {
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Failed to parse user object from localStorage', error);
    return null;
  }
};

export const getUserRole = () => {
  const user = getUser();
  // Support both backend formats: user.role (as string) or userRole fallback in localStorage
  return user?.role || localStorage.getItem('userRole') || '';
};

export const getAccessToken = () => {
  return localStorage.getItem('accessToken');
};

export const getRefreshToken = () => {
  return localStorage.getItem('refreshToken');
};

export const isRecruiter = () => {
  return getUserRole() === 'RECRUITER';
};

export const isCandidate = () => {
  return getUserRole() === 'CANDIDATE';
};

export const isAdmin = () => {
  return getUserRole() === 'ADMIN';
};
