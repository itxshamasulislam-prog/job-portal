const JobFilters = ({
  filters,
  setFilters,
  onClearFilters,
}) => {
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Filters
        </h2>

        <button
          type="button"
          onClick={onClearFilters}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Clear all
        </button>
      </div>

      {/* Employment Type */}
      <div className="mb-6">
        <label
          htmlFor="employment-type"
          className="mb-3 block text-sm font-semibold text-slate-800"
        >
          Employment Type
        </label>

        <select
          id="employment-type"
          value={filters.type}
          onChange={(e) => handleFilterChange("type", e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      {/* Workplace */}
      <div className="mb-6">
        <label
          htmlFor="workplace"
          className="mb-3 block text-sm font-semibold text-slate-800"
        >
          Workplace
        </label>

        <select
          id="workplace"
          value={filters.workplace}
          onChange={(e) => handleFilterChange("workplace", e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>
      </div>

      {/* Experience */}
      <div className="mb-6">
        <label
          htmlFor="experience"
          className="mb-3 block text-sm font-semibold text-slate-800"
        >
          Experience Level
        </label>

        <select
          id="experience"
          value={filters.experience}
          onChange={(e) => handleFilterChange("experience", e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">All Levels</option>
          <option value="Entry">Entry Level</option>
          <option value="Mid">Mid Level</option>
          <option value="Senior">Senior Level</option>
        </select>
      </div>

      {/* Minimum Salary */}
      <div>
        <label
          htmlFor="salary"
          className="mb-3 block text-sm font-semibold text-slate-800"
        >
          Minimum Salary (Annual USD demo)
        </label>

        <select
          id="salary"
          value={filters.minSalary}
          onChange={(e) =>
            handleFilterChange("minSalary", Number(e.target.value))
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value={0}>Any Salary</option>
          <option value={40000}>$40,000+</option>
          <option value={60000}>$60,000+</option>
          <option value={80000}>$80,000+</option>
          <option value={100000}>$100,000+</option>
        </select>
      </div>

    </aside>
  );
};

export default JobFilters;