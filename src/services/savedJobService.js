
import { supabase } from "../lib/supabaseClient";

// Get saved job IDs for the currently logged-in user
export const getSavedJobIds = async (userId) => {
  const { data, error } = await supabase
    .from("saved_jobs")
    .select("job_id")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return data.map((item) => item.job_id);
};

// Save a job
export const addSavedJob = async (userId, jobId) => {
  const { error } = await supabase
    .from("saved_jobs")
    .insert({
      user_id: userId,
      job_id: jobId,
    });

  if (error) {
    throw error;
  }
};

// Remove a saved job
export const removeSavedJob = async (userId, jobId) => {
  const { error } = await supabase
    .from("saved_jobs")
    .delete()
    .eq("user_id", userId)
    .eq("job_id", jobId);

  if (error) {
    throw error;
  }
};

// Remove all saved jobs for the current user
export const removeAllSavedJobs = async (userId) => {
  const { error } = await supabase
    .from("saved_jobs")
    .delete()
    .eq("user_id", userId);

  if (error) {
    throw error;
  }
};
