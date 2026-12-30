import { MapPin, BriefcaseBusiness, Clock3, DollarSign } from "lucide-react";

const JobCard = ({ job }) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:border-blue-200 hover:shadow-md sm:p-6">

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        {/* Company and Job Information */}
        <div className="flex gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <BriefcaseBusiness size={24} />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              {job.company}
            </p>

            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {job.title}
            </h3>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">

              <span className="flex items-center gap-1.5">
                <MapPin size={15} />
                {job.location}
              </span>

              <span className="flex items-center gap-1.5">
                <BriefcaseBusiness size={15} />
                {job.type}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock3 size={15} />
                {job.experience}
              </span>

            </div>
          </div>

        </div>

        {/* Salary */}
        <div className="sm:text-right">
          <p className="flex items-center gap-1 font-bold text-slate-900 sm:justify-end">
            <DollarSign size={17} className="text-blue-600" />
            {job.salary}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Posted {job.postedDaysAgo} days ago
          </p>
        </div>

      </div>

      {/* Job Description */}
      <p className="mt-5 text-sm leading-7 text-slate-600">
        {job.description}
      </p>

      {/* Skills and Job Tags */}
      <div className="mt-5 flex flex-wrap items-center gap-2">

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {job.workplace}
        </span>

        {job.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
          >
            {skill}
          </span>
        ))}

      </div>

    </article>
  );
};

export default JobCard;