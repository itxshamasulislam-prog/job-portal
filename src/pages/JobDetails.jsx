
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Building2,
  CheckCircle2,
} from "lucide-react";

import useJobs from "../hooks/useJobs";
import { getJobById } from "../services/jobService";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { toggleSaveJob, isJobSaved } = useJobs();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");
        setJob(null);

        const jobData = await getJobById(id);

        setJob(jobData);
      } catch (err) {
        console.error("Failed to fetch job:", err.message);
        setError("Unable to load this job. It may have been removed or the link is incorrect.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading job details...
          </p>
        </div>
      </div>
    );
  }

  // Error / Job Not Found State
  if (error || !job) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <BriefcaseBusiness size={45} className="text-slate-300" />

        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Job Not Found
        </h2>

        <p className="mt-2 max-w-md text-slate-500">
          {error || "This job may have been removed or the link is incorrect."}
        </p>

        <Link
          to="/jobs"
          className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Browse Jobs
        </Link>
      </div>
    );
  }

  const saved = isJobSaved(job.id);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/jobs"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">

            <div className="flex gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Building2 size={30} />
              </div>

              <div>
                <p className="font-medium text-slate-500">
                  {job.company}
                </p>

                <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  {job.title}
                </h1>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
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
              </div>
            </div>

            <div className="sm:text-right">
              <p className="flex items-center gap-1 text-xl font-bold text-slate-900">
                <DollarSign size={20} className="text-blue-600" />
                {job.salary}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Posted {job.postedDaysAgo} days ago
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">

            <Link
              to="/apply"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Apply Now
            </Link>

            <button
              type="button"
              onClick={() => toggleSaveJob(job.id)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              {saved ? (
                <BookmarkCheck size={17} />
              ) : (
                <Bookmark size={17} />
              )}

              {saved ? "Saved" : "Save Job"}
            </button>
          </div>
        </div>

        {/* Job Information */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">

          <div className="space-y-6 lg:col-span-2">

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Job Description
              </h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-8 text-slate-600">
                {job.description}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Required Skills
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {job.skills?.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Job Overview
            </h2>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <BriefcaseBusiness className="text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Employment Type</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.type}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.location}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock3 className="text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Experience</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.experience}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CalendarDays className="text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Posted</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.postedDaysAgo} days ago
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <CheckCircle2 className="text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Workplace</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.workplace}
                  </p>
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;
