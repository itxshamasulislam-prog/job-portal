
const statusStyles = {
  Submitted: "bg-blue-50 text-blue-700 ring-blue-200",
  "Under Review": "bg-amber-50 text-amber-700 ring-amber-200",
  Shortlisted: "bg-green-50 text-green-700 ring-green-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Interview: "bg-purple-50 text-purple-700 ring-purple-200",
};

const ApplicationStatusBadge = ({ status = "Submitted" }) => {
  const styles =
    statusStyles[status] ||
    "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}
    >
      {status}
    </span>
  );
};

export default ApplicationStatusBadge;
