export const getUserRole = () => {
  return localStorage.getItem('userRole');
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
