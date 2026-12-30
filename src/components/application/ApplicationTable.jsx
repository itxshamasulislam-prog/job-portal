
import { Eye, FileText } from "lucide-react";
import ApplicationStatusBadge from "./ApplicationStatusBadge";

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const ApplicationTable = ({
  applications = [],
  onViewDetails,
}) => {
  const getApplicantName = (application) => {
    const firstName =
      application.firstName || application.first_name || "";

    const lastName =
      application.lastName || application.last_name || "";

    return `${firstName} ${lastName}`.trim() || "Applicant";
  };

  const getApplicationDate = (application) => {
    return (
      application.submittedAt ||
      application.submitted_at ||
      application.createdAt ||
      application.created_at
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
        <h2 className="text-lg font-bold text-slate-900">
          Application History
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          View and manage your submitted applications.
        </p>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Applicant
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Reference
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Applied Date
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {applications.map((application) => (
              <tr
                key={application.id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-6 py-5">
                  <p className="font-semibold text-slate-800">
                    {getApplicantName(application)}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {application.email || "Email unavailable"}
                  </p>
                </td>

                <td className="px-6 py-5">
                  <span className="text-sm font-medium text-slate-600">
                    {application.id || "N/A"}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span className="text-sm text-slate-600">
                    {formatDate(getApplicationDate(application))}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <ApplicationStatusBadge
                    status={application.status || "Submitted"}
                  />
                </td>

                <td className="px-6 py-5 text-right">
                  <button
                    type="button"
                    onClick={() => onViewDetails?.(application)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Eye size={15} />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="divide-y divide-slate-100 md:hidden">
        {applications.map((application) => (
          <div
            key={application.id}
            className="space-y-4 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800">
                  {getApplicantName(application)}
                </h3>

                <p className="mt-1 break-all text-xs text-slate-500">
                  {application.email || "Email unavailable"}
                </p>
              </div>

              <ApplicationStatusBadge
                status={application.status || "Submitted"}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <FileText size={14} />
                {application.id || "N/A"}
              </span>

              <span>
                {formatDate(getApplicationDate(application))}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onViewDetails?.(application)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <Eye size={16} />
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationTable;
