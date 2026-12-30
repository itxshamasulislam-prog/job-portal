
const STORAGE_KEY = "careerhub_saved_jobs";

// Get saved job IDs from localStorage
export const getSavedJobs = () => {
  try {
    const savedJobs = localStorage.getItem(STORAGE_KEY);

    if (!savedJobs) {
      return [];
    }

    const parsedJobs = JSON.parse(savedJobs);

    return Array.isArray(parsedJobs)
      ? parsedJobs.filter((id) => typeof id === "string")
      : [];
  } catch (error) {
    console.error("Error reading saved jobs:", error);
    return [];
  }
};

// Save job IDs to localStorage
export const saveJobsToStorage = (savedJobIds) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(savedJobIds)
    );
  } catch (error) {
    console.error("Error saving jobs:", error);
  }
};

// Clear saved jobs from localStorage
export const clearSavedJobsFromStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
};
