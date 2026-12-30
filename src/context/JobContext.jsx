
import {
  createContext,
  useEffect,
  useReducer,
} from "react";

import jobReducer, {
  initialState,
} from "../reducers/jobReducer";

import {
  getSavedJobs,
  saveJobsToStorage,
} from "../utils/storage";

export const JobContext = createContext(null);

const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    jobReducer,
    initialState,
    (initial) => ({
      ...initial,
      savedJobIds: getSavedJobs(),
    })
  );

  // Persist saved jobs whenever the state changes
  useEffect(() => {
    saveJobsToStorage(state.savedJobIds);
  }, [state.savedJobIds]);

  // Save or unsave a job
  const toggleSaveJob = (jobId) => {
    dispatch({
      type: "TOGGLE_SAVE_JOB",
      payload: jobId,
    });
  };

  // Check whether a job is saved
  const isJobSaved = (jobId) => {
    return state.savedJobIds.includes(jobId);
  };

  // Clear all saved jobs
  const clearSavedJobs = () => {
    dispatch({
      type: "CLEAR_SAVED_JOBS",
    });
  };

  const value = {
    savedJobIds: state.savedJobIds,
    toggleSaveJob,
    isJobSaved,
    clearSavedJobs,
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};

export default JobProvider;
