
const STORAGE_KEY = "careerhub_applications";

// Get all saved applications
export const getApplications = () => {
  try {
    const storedApplications = localStorage.getItem(STORAGE_KEY);

    if (!storedApplications) {
      return [];
    }

    const parsedApplications = JSON.parse(storedApplications);

    return Array.isArray(parsedApplications)
      ? parsedApplications
      : [];
  } catch (error) {
    console.error("Error reading applications:", error);
    return [];
  }
};

// Get a single application by ID
export const getApplicationById = (id) => {
  const applications = getApplications();

  return applications.find(
    (application) => application.id === id
  ) || null;
};

// Save applications
export const saveApplications = (applications) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(applications)
    );

    return true;
  } catch (error) {
    console.error("Error saving applications:", error);
    return false;
  }
};
