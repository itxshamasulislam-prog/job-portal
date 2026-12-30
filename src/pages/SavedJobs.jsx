
import { useEffect, useState } from "react";
import { Bookmark, Trash2 } from "lucide-react";

import JobCard from "../components/jobs/JobCard";
import useJobs from "../hooks/useJobs";
import { getJobs } from "../services/jobService";

const SavedJobs = () => {
  const {
    savedJobIds,
    clearSavedJobs,
    savedJobsLoading,
    savedJobsError,
    isAuthenticated,
  } = useJobs();

  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [clearError, setClearError] = useState("");
  const [isClearing, setIsClearing] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchSavedJobs = async () => {
      if (savedJobsLoading) {
        return;
      }

      if (!isAuthenticated || savedJobIds.length === 0) {
        setSavedJobs([]);
        setLoading(false);
        setError("");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const allJobs = await getJobs();

        if (!isMounted) return;

        const filteredJobs = allJobs.filter((job) =>
          savedJobIds.includes(job.id)
        );

        setSavedJobs(filteredJobs);
      } catch (fetchError) {
        console.error("Failed to fetch saved jobs:", fetchError);

        if (isMounted) {
          setError("Unable to load saved jobs. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSavedJobs();

    return () => {
      isMounted = false;
    };
  }, [
    savedJobIds,
    savedJobsLoading,
    isAuthenticated,
    retryKey,
  ]);

  const handleClearSavedJobs = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to remove all saved jobs?"
    );

    if (!confirmed) return;

    setIsClearing(true);
    setClearError("");

    const result = await clearSavedJobs();

    if (!result.success) {
      setClearError(result.message);
    }

    setIsClearing(false);
  };

  if (savedJobsLoading || loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-slate-500">
          Loading your saved jobs...
        </p>
      </section>
    );
  }

  if (savedJobsError) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-600">{savedJobsError}</p>

          <button
            type="button"
            onClick={() => setRetryKey((prev) => prev + 1)}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => setRetryKey((prev) => prev + 1)}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="text-blue-600" size={25} />

            <h1 className="text-2xl font-bold text-slate-900">
              Saved Jobs
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Manage the jobs you have saved for later.
          </p>
        </div>

        {savedJobs.length > 0 && (
          <button
            type="button"
            onClick={handleClearSavedJobs}
            disabled={isClearing}
            className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            <Trash2 size={17} />

            {isClearing ? "Removing..." : "Remove All"}
          </button>
        )}
      </div>

      {clearError && (
        <p className="mb-5 text-sm text-red-600">
          {clearError}
        </p>
      )}

      {savedJobs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Bookmark size={26} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-slate-900">
            No saved jobs yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            When you find a job you like, click the bookmark
            icon to save it here.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-slate-500">
            You have saved {savedJobs.length}{" "}
            {savedJobs.length === 1 ? "job" : "jobs"}.
          </p>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default SavedJobs;
