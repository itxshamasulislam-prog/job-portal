
import { useEffect, useMemo, useState } from "react";

import { getJobs } from "../services/jobService";

import JobSearch from "../components/jobs/JobSearch";
import JobFilters from "../components/jobs/JobFilters";
import JobCard from "../components/jobs/JobCard";

const initialFilters = {
  type: "",
  workplace: "",
  experience: "",
  minSalary: 0,
};

const Jobs = () => {
  // Jobs fetched from Supabase
  const [jobs, setJobs] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search states
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  // Filter states
  const [filters, setFilters] = useState(initialFilters);

  // Sorting state
  const [sortBy, setSortBy] = useState("newest");

  // Fetch jobs from Supabase
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getJobs();

      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs:", err.message);
      setError("Unable to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Search, filter and sort jobs
  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // 1. Search by title, company, description or skills
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      result = result.filter((job) => {
        return (
          job.title?.toLowerCase().includes(query) ||
          job.company?.toLowerCase().includes(query) ||
          job.description?.toLowerCase().includes(query) ||
          job.skills?.some((skill) =>
            skill.toLowerCase().includes(query)
          )
        );
      });
    }

    // 2. Search by location
    if (location.trim()) {
      const locationQuery = location.toLowerCase().trim();

      result = result.filter((job) =>
        job.location?.toLowerCase().includes(locationQuery)
      );
    }

    // 3. Filter by employment type
    if (filters.type) {
      result = result.filter(
        (job) => job.type === filters.type
      );
    }

    // 4. Filter by workplace
    if (filters.workplace) {
      result = result.filter(
        (job) => job.workplace === filters.workplace
      );
    }

    // 5. Filter by experience
    if (filters.experience) {
      result = result.filter(
        (job) => job.experience === filters.experience
      );
    }

    // 6. Filter by minimum salary
    // Only compare USD salaries
    if (filters.minSalary > 0) {
      result = result.filter(
        (job) =>
          job.salary?.startsWith("$") &&
          job.salaryMin >= filters.minSalary
      );
    }

    // 7. Sorting
    if (sortBy === "newest") {
      result.sort(
        (a, b) => a.postedDaysAgo - b.postedDaysAgo
      );
    }

    if (sortBy === "oldest") {
      result.sort(
        (a, b) => b.postedDaysAgo - a.postedDaysAgo
      );
    }

    // Only compare USD salaries
    if (sortBy === "salary-high") {
      result = result
        .filter((job) => job.salary?.startsWith("$"))
        .sort((a, b) => b.salaryMin - a.salaryMin);
    }

    if (sortBy === "salary-low") {
      result = result
        .filter((job) => job.salary?.startsWith("$"))
        .sort((a, b) => a.salaryMin - b.salaryMin);
    }

    return result;
  }, [jobs, searchTerm, location, filters, sortBy]);

  // Clear all search and filter values
  const handleClearFilters = () => {
    setSearchTerm("");
    setLocation("");
    setFilters(initialFilters);
    setSortBy("newest");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <div className="mb-8 text-center">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              Find Your Next Opportunity
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Find a Job That Matches
              <span className="text-blue-600"> Your Skills</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore exciting career opportunities from companies
              around the world and take the next step in your career.
            </p>
          </div>

          <JobSearch
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            location={location}
            setLocation={setLocation}
          />

        </div>
      </section>

      {/* Job Listings Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr]">

          {/* Filters Sidebar */}
          <JobFilters
            filters={filters}
            setFilters={setFilters}
            onClearFilters={handleClearFilters}
          />

          {/* Job Results */}
          <div>

            {/* Results Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Available Jobs
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Showing {filteredJobs.length} of {jobs.length} jobs
                </p>
              </div>

              {/* Sorting */}
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-jobs"
                  className="whitespace-nowrap text-sm font-medium text-slate-600"
                >
                  Sort by:
                </label>

                <select
                  id="sort-jobs"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="salary-high">Highest Salary</option>
                  <option value="salary-low">Lowest Salary</option>
                </select>
              </div>

            </div>

            {/* Loading State */}
            {loading && (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

                <p className="mt-4 text-sm font-medium text-slate-600">
                  Loading jobs...
                </p>
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center">

                <h3 className="text-lg font-bold text-red-600">
                  Something went wrong
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchJobs}
                  className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Try Again
                </button>

              </div>
            )}

            {/* Job Cards */}
            {!loading && !error && (
              <>
                {filteredJobs.length > 0 ? (
                  <div className="space-y-4">

                    {filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                      />
                    ))}

                  </div>
                ) : (

                  // Empty State
                  <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
                      🔍
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                      No Jobs Found
                    </h3>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                      We couldn't find any jobs matching your search.
                      Try changing your keywords or removing some filters.
                    </p>

                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Clear All Filters
                    </button>

                  </div>
                )}
              </>
            )}

          </div>

        </div>

      </section>

    </div>
  );
};

export default Jobs;
