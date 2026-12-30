
import {
  FileText,
  Clock3,
  CheckCircle2,
  XCircle,
  Users,
  CalendarCheck,
} from "lucide-react";

const ApplicationStats = ({ applications = [] }) => {
  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Submitted",
      value: applications.filter(
        (item) => (item.status || "Submitted") === "Submitted"
      ).length,
      icon: Clock3,
      color: "bg-sky-50 text-sky-600",
    },
    {
      title: "Under Review",
      value: applications.filter(
        (item) => item.status === "Under Review"
      ).length,
      icon: Users,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Shortlisted",
      value: applications.filter(
        (item) => item.status === "Shortlisted"
      ).length,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Interview",
      value: applications.filter(
        (item) => item.status === "Interview"
      ).length,
      icon: CalendarCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Rejected",
      value: applications.filter(
        (item) => item.status === "Rejected"
      ).length,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={23} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApplicationStats;
