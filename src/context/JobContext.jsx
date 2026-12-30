
import {
  createContext,
  useEffect,
  useReducer,
  useState,
} from "react";

import jobReducer, {
  initialState,
} from "../reducers/jobReducer";

import { useAuth } from "./AuthContext";

import {
  getSavedJobIds,
  addSavedJob,
  removeSavedJob,
  removeAllSavedJobs,
} from "../services/savedJobService";

const JobContext = createContext(null);

export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    jobReducer,
    initialState
  );

  const [savedJobsLoading, setSavedJobsLoading] = useState(true);
  const [savedJobsError, setSavedJobsError] = useState("");

  const { user, authLoading } = useAuth();

  // Load saved jobs whenever the authenticated user changes
  useEffect(() => {
    let isMounted = true;

    const loadSavedJobs = async () => {
      if (authLoading) {
        return;
      }

      setSavedJobsError("");
      setSavedJobsLoading(true);

      if (!user) {
        dispatch({
          type: "CLEAR_SAVED_JOBS",
        });

        setSavedJobsLoading(false);
        return;
      }

      try {
        const savedJobIds = await getSavedJobIds(user.id);

        if (!isMounted) return;

        dispatch({
          type: "LOAD_SAVED_JOBS",
          payload: savedJobIds,
        });
      } catch (error) {
        console.error("Failed to load saved jobs:", error);

        if (isMounted) {
          setSavedJobsError(
            "Unable to load your saved jobs."
          );
        }
      } finally {
        if (isMounted) {
          setSavedJobsLoading(false);
        }
      }
    };

    loadSavedJobs();

    return () => {
      isMounted = false;
    };
  }, [user?.id, authLoading]);

  // Save or remove a job
  const toggleSaveJob = async (jobId) => {
    if (!user) {
      return {
        success: false,
        message: "Please log in to save jobs.",
      };
    }

    const isSaved = state.savedJobIds.includes(jobId);

    try {
      if (isSaved) {
        await removeSavedJob(user.id, jobId);
      } else {
        await addSavedJob(user.id, jobId);
      }

      dispatch({
        type: "TOGGLE_SAVE_JOB",
        payload: jobId,
      });

      return {
        success: true,
        saved: !isSaved,
      };
    } catch (error) {
      console.error("Failed to update saved job:", error);

      return {
        success: false,
        message: "Unable to update saved jobs. Please try again.",
      };
    }
  };

  // Check whether a job is saved
  const isJobSaved = (jobId) => {
    return state.savedJobIds.includes(jobId);
  };

  // Clear all saved jobs
  const clearSavedJobs = async () => {
    if (!user) {
      return {
        success: false,
        message: "Please log in first.",
      };
    }

    try {
      await removeAllSavedJobs(user.id);

      dispatch({
        type: "CLEAR_SAVED_JOBS",
      });

      return {
        success: true,
      };
    } catch (error) {
      console.error("Failed to clear saved jobs:", error);

      return {
        success: false,
        message: "Unable to clear saved jobs. Please try again.",
      };
    }
  };

  return (
    <JobContext.Provider
      value={{
        savedJobIds: state.savedJobIds,
        toggleSaveJob,
        isJobSaved,
        clearSavedJobs,
        savedJobsLoading,
        savedJobsError,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export default JobContext;
