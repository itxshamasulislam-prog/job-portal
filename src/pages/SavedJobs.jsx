
import { Link } from "react-router-dom";
import { Bookmark, BriefcaseBusiness, ArrowRight } from "lucide-react";

import { jobs } from "../data/jobs";
import JobCard from "../components/jobs/JobCard";
import useJobs from "../hooks/useJobs";

const SavedJobs = () => {
  const { savedJobIds, clearSavedJobs } = useJobs();

  const savedJobs = jobs.filter((job) =>
    savedJobIds.includes(job.id)
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
              <Bookmark size={14} />
              Your Bookmarks
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Saved Jobs
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Keep track of opportunities you want to explore.
            </p>
          </div>

          {savedJobs.length > 0 && (
            <button
              type="button"
              onClick={clearSavedJobs}
              className="rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              Remove All Saved Jobs
            </button>
          )}
        </div>

        {savedJobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <BriefcaseBusiness size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No Saved Jobs Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
              You haven't saved any jobs. Browse available opportunities
              and bookmark the positions that interest you.
            </p>

            <Link
              to="/jobs"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Jobs
              <ArrowRight size={17} />
            </Link>

          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-slate-500">
              You have saved {savedJobs.length}{" "}
              {savedJobs.length === 1 ? "job" : "jobs"}.
            </p>

            <div className="grid gap-5">
              {savedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default SavedJobs;
