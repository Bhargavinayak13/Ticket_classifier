const CATEGORIES = ["All", "Billing", "Technical", "Account", "General", "Features"];
const PRIORITIES = ["All", "High", "Medium", "Low"];
const STATUSES = ["All", "Open", "In Progress", "Resolved"];

const FilterBar = ({ filters, onFilterChange, searchQuery, onSearchChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">

      {/* Search */}
      <input
        type="text"
        placeholder="Search tickets..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-300"
      />

      <div className="flex flex-wrap gap-4">

        {/* Category Filter */}
        <div>
          <p className="text-xs text-gray-400 mb-1 font-semibold uppercase">Category</p>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onFilterChange("category", cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  filters.category === cat
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <p className="text-xs text-gray-400 mb-1 font-semibold uppercase">Priority</p>
          <div className="flex gap-2 flex-wrap">
            {PRIORITIES.map((pri) => (
              <button
                key={pri}
                onClick={() => onFilterChange("priority", pri)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  filters.priority === pri
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                }`}
              >
                {pri}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <p className="text-xs text-gray-400 mb-1 font-semibold uppercase">Status</p>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((sta) => (
              <button
                key={sta}
                onClick={() => onFilterChange("status", sta)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  filters.status === sta
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                }`}
              >
                {sta}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default FilterBar;