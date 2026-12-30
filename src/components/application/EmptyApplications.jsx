
import { FileSearch, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

const EmptyApplications = ({
  isFiltered = false,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <FileSearch size={32} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {isFiltered
          ? "No matching applications found"
          : "No applications yet"}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {isFiltered
          ? "Try changing your search term or status filter to find your applications."
          : "You haven't submitted any job applications yet. Explore available opportunities and take the next step in your career."}
      </p>

      {!isFiltered && (
        <Link
          to="/jobs"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <BriefcaseBusiness size={17} />
          Explore Jobs
        </Link>
      )}
    </div>
  );
};

export default EmptyApplications;
