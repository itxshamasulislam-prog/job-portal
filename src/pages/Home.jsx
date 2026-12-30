
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  ArrowRight,
  BriefcaseBusiness,
  Users,
  Building2,
  TrendingUp,
} from "lucide-react";

import JobCard from "../components/jobs/JobCard";
import { getJobs } from "../services/jobService";

const Home = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs();

        if (isMounted) {
          setFeaturedJobs(data.slice(0, 4));
        }
      } catch (err) {
        console.error("Failed to fetch featured jobs:", err.message);

        if (isMounted) {
          setError("Unable to load featured jobs. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedJobs();

    return () => {
      isMounted = false;
    };
  }, [retryKey]);

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (searchTerm.trim()) {
      params.set("search", searchTerm.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    const queryString = params.toString();

    navigate(queryString ? `/jobs?${queryString}` : "/jobs");
  };

  const categories = [
    {
      name: "Development",
      count: "Software & Web",
      icon: BriefcaseBusiness,
    },
    {
      name: "Design",
      count: "UI/UX & Product",
      icon: TrendingUp,
    },
    {
      name: "Marketing",
      count: "Digital Marketing",
      icon: Users,
    },
    {
      name: "Business",
      count: "Management & Sales",
      icon: Building2,
    },
  ];

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">

          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Find your next opportunity
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Discover Your Next
            <span className="text-blue-600"> Career Opportunity</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Explore exciting career opportunities, connect with employers,
            and take the next step towards your professional goals.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="shrink-0 text-slate-400" size={21} />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Job title, company or skills"
                className="w-full py-3 text-sm outline-none"
              />
            </div>

            <div className="flex flex-1 items-center gap-3 border-t border-slate-100 px-3 sm:border-l sm:border-t-0">
              <Building2 className="shrink-0 text-slate-400" size={21} />

              <input
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City or location"
                className="w-full py-3 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Search size={18} />
              Search Jobs
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-500">
            Popular searches: React Developer, UI/UX Designer, Full Stack Developer
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Explore Job Categories
              </h2>

              <p className="mt-2 text-slate-500">
                Find opportunities in your preferred industry.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  to="/jobs"
                  className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {category.count}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                    Explore Jobs
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Opportunities
              </h2>

              <p className="mt-2 text-slate-500">
                Explore some of our latest job opportunities.
              </p>
            </div>

            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Jobs
              <ArrowRight size={17} />
            </Link>
          </div>

          {loading ? (
            <div className="flex min-h-48 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                <p className="mt-4 text-sm text-slate-500">
                  Loading featured jobs...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
              <p className="text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => setRetryKey((previous) => previous + 1)}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : featuredJobs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
              <BriefcaseBusiness
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-bold text-slate-900">
                No Featured Jobs Available
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                New opportunities will appear here when available.
              </p>
            </div>
          ) : (
            <div className="grid gap-5">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 px-6 py-14 text-center sm:px-12">

          <h2 className="text-3xl font-bold text-white">
            Ready to Take the Next Step?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
            Explore opportunities, submit your applications, and move closer
            to your career goals.
          </p>

          <Link
            to="/jobs"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Jobs
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
};

export default Home;
