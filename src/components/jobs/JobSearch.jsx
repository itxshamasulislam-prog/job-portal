import { Search, MapPin } from "lucide-react";

const JobSearch = ({
  searchTerm,
  setSearchTerm,
  location,
  setLocation,
}) => {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[1fr_1fr_auto]">

      {/* Job Search */}
      <div className="flex items-center gap-3 px-3">
        <Search size={20} className="shrink-0 text-slate-400" />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Job title, company or skills"
          className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Location Search */}
      <div className="flex items-center gap-3 border-t border-slate-100 px-3 md:border-l md:border-t-0">
        <MapPin size={20} className="shrink-0 text-slate-400" />

        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City or location"
          className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Search Button */}
      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        <Search size={17} />
        Search Jobs
      </button>

    </div>
  );
};

export default JobSearch;