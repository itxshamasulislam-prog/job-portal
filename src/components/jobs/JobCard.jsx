
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Bookmark,
  BookmarkCheck,
  DollarSign,
} from "lucide-react";

import useJobs from "../../hooks/useJobs";

const JobCard = ({ job }) => {
  const {
    toggleSaveJob,
    isJobSaved,
    isAuthenticated,
    savedJobsLoading,
  } = useJobs();

  const navigate = useNavigate();

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const saved = isJobSaved(job.id);

  const handleSaveJob = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setIsSaving(true);
    setSaveError("");

    const result = await toggleSaveJob(job.id);

    if (!result.success) {
      setSaveError(result.message);
    }

    setIsSaving(false);
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <BriefcaseBusiness size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-slate-900">
              {job.title}
            </h3>

            <p className="mt-1 text-sm font-medium text-slate-600">
              {job.company}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSaveJob}
          disabled={isSaving || savedJobsLoading}
          aria-label={saved ? "Remove saved job" : "Save job"}
          title={saved ? "Remove saved job" : "Save job"}
          className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saved ? (
            <BookmarkCheck size={20} className="text-blue-600" />
          ) : (
            <Bookmark size={20} />
          )}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <MapPin size={16} />
          {job.location}
        </span>

        <span className="flex items-center gap-1.5">
          <BriefcaseBusiness size={16} />
          {job.type}
        </span>

        <span className="flex items-center gap-1.5">
          <Clock3 size={16} />
          {job.experience}
        </span>
      </div>

      {job.salary && (
        <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-slate-700">
          <DollarSign size={16} />
          {job.salary}
        </div>
      )}

      {job.description && (
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
          {job.description}
        </p>
      )}

      {job.skills?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {saveError && (
        <p className="mt-3 text-sm text-red-600">
          {saveError}
        </p>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400">
          {job.postedDaysAgo === 0
            ? "Posted today"
            : `Posted ${job.postedDaysAgo} days ago`}
        </span>

        <Link
          to={`/jobs/${job.id}`}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default JobCard;
