
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  FileText,
  AlertCircle,
} from "lucide-react";

import ApplicationStats from "../components/application/ApplicationStats";
import ApplicationTable from "../components/application/ApplicationTable";
import ApplicationDetails from "../components/application/ApplicationDetails";
import EmptyApplications from "../components/application/EmptyApplications";

import { getApplicationsByUser } from "../services/applicationService";
import { useAuth } from "../context/AuthContext";

const ApplicationTracking = () => {
  const { user, authLoading } = useAuth();

  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch applications from Supabase
  const loadApplications = async () => {
    if (!user?.id) {
      setApplications([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const data = await getApplicationsByUser(user.id);

      // Convert Supabase database fields into frontend fields
      const formattedApplications = data.map((application) => ({
        ...application,

        firstName: application.first_name,
        lastName: application.last_name,

        hasNoExperience: application.has_no_experience,

        submittedAt: application.submitted_at,
        createdAt: application.created_at,

        // Keep the original resume metadata
        resume: application.resume,
      }));

      setApplications(formattedApplications);
    } catch (err) {
      console.error("Failed to load applications:", err);

      setError(
        err.message || "Unable to load your applications. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Load applications when authentication is ready
  useEffect(() => {
    if (!authLoading) {
      loadApplications();
    }
  }, [user?.id, authLoading]);

  // Filter applications
  const filteredApplications = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return applications
      .filter((application) => {
        const fullName = `${application.firstName || ""} ${
          application.lastName || ""
        }`.toLowerCase();

        const email = (application.email || "").toLowerCase();

        const reference = String(application.id || "").toLowerCase();

        const matchesSearch =
          fullName.includes(search) ||
          email.includes(search) ||
          reference.includes(search);

        const status = application.status || "Submitted";

        const matchesStatus =
          selectedStatus === "All" ||
          status === selectedStatus;

        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.submittedAt || b.createdAt || 0) -
          new Date(a.submittedAt || a.createdAt || 0)
      );
  }, [applications, searchTerm, selectedStatus]);

  // Refresh applications
  const handleRefresh = () => {
    loadApplications();
  };

  const hasFilters =
    searchTerm.trim() !== "" || selectedStatus !== "All";

  const isEmpty = applications.length === 0;
  const noResults = filteredApplications.length === 0;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
              <FileText size={14} />
              CareerHub Dashboard
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              My Applications
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Track your job applications and review their current status.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading || authLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={isLoading ? "animate-spin" : ""}
            />
            {isLoading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8">
          <ApplicationStats applications={applications} />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <RefreshCw
              size={28}
              className="mx-auto animate-spin text-blue-600"
            />

            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading your applications...
            </p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <AlertCircle
              size={32}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Something went wrong
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRefresh}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Application History */}
        {!isLoading && !error && !isEmpty && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Your Applications
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredApplications.length}{" "}
                  {filteredApplications.length === 1
                    ? "application"
                    : "applications"}{" "}
                  found
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col gap-3 sm:flex-row">

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(event.target.value)
                    }
                    placeholder="Search applications..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                  />
                </div>

                <select
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value)
                  }
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="All">All Statuses</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Application Table */}
            {noResults ? (
              <EmptyApplications isFiltered={hasFilters} />
            ) : (
              <ApplicationTable
                applications={filteredApplications}
                onViewDetails={setSelectedApplication}
              />
            )}

            {/* Clear Filters */}
            {hasFilters && (
              <div className="mt-4 text-right">
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedStatus("All");
                  }}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Empty Dashboard */}
        {!isLoading && !error && isEmpty && (
          <EmptyApplications />
        )}

      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <ApplicationDetails
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  );
};

export default ApplicationTracking;
