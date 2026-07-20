export const setLatestResumeId = (id, action = 'saved') => {
  if (id === null || id === undefined) return;
  localStorage.setItem('latestResumeId', String(id));
  if (action === 'updated') {
    console.log(`Latest Resume ID updated: ${id}`);
  } else {
    console.log(`Latest Resume ID saved: ${id}`);
  }
};

export const getLatestResumeId = () => {
  return localStorage.getItem('latestResumeId');
};

export const clearLatestResumeId = () => {
  localStorage.removeItem('latestResumeId');
  console.log('Latest Resume ID removed:');
};

export const findNewestResumeId = (resumes) => {
  if (!resumes || resumes.length === 0) return null;
  
  // Sort by id descending (assuming higher id = newer) or uploaded_at
  const sorted = [...resumes].sort((a, b) => {
    const idA = a._id || a.id;
    const idB = b._id || b.id;
    // If IDs are numbers, we can subtract
    if (typeof idA === 'number' && typeof idB === 'number') {
      return idB - idA;
    }
    // Fallback to date if available
    const dateA = new Date(a.uploaded_at || a.createdAt || a.created_at || 0).getTime();
    const dateB = new Date(b.uploaded_at || b.createdAt || b.created_at || 0).getTime();
    if (dateA !== dateB) return dateB - dateA;
    
    // String comparison for IDs (e.g., MongoDB ObjectIds or UUIDs)
    return String(idB).localeCompare(String(idA));
  });

  const newest = sorted[0];
  return newest._id || newest.id;
};
