interface HorizontalFiltersProps {
  statusFilters: string[];
  setStatusFilters: (filters: string[]) => void;
  priorityFilters: string[];
  setPriorityFilters: (filters: string[]) => void;
  statusCounts: {
    todo: number;
    inProgress: number;
    review: number;
    complete: number;
  };
}

export default function HorizontalFilters({
  statusFilters,
  setStatusFilters,
  priorityFilters,
  setPriorityFilters,
  statusCounts,
}: HorizontalFiltersProps) {
  const handleStatusFilterChange = (status: string, checked: boolean) => {
    if (checked) {
      setStatusFilters([...statusFilters, status]);
    } else {
      setStatusFilters(statusFilters.filter(s => s !== status));
    }
  };

  const handlePriorityFilterChange = (priority: string, checked: boolean) => {
    if (checked) {
      setPriorityFilters([...priorityFilters, priority]);
    } else {
      setPriorityFilters(priorityFilters.filter(p => p !== priority));
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex flex-wrap items-center gap-8">
        {/* Status Filters */}
        <div className="flex items-center space-x-4">
          <h3 className="text-sm font-medium text-gray-900">Status:</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleStatusFilterChange("todo", !statusFilters.includes("todo"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                statusFilters.includes("todo")
                  ? "bg-gray-100 text-gray-800 border border-gray-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>To Do</span>
              <span className="text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
                {statusCounts.todo}
              </span>
            </button>
            <button
              onClick={() => handleStatusFilterChange("in-progress", !statusFilters.includes("in-progress"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                statusFilters.includes("in-progress")
                  ? "bg-blue-100 text-blue-800 border border-blue-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>In Progress</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                statusFilters.includes("in-progress")
                  ? "bg-blue-200 text-blue-700"
                  : "bg-gray-200 text-gray-600"
              }`}>
                {statusCounts.inProgress}
              </span>
            </button>
            <button
              onClick={() => handleStatusFilterChange("review", !statusFilters.includes("review"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                statusFilters.includes("review")
                  ? "bg-yellow-100 text-yellow-800 border border-yellow-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>Review</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                statusFilters.includes("review")
                  ? "bg-yellow-200 text-yellow-700"
                  : "bg-gray-200 text-gray-600"
              }`}>
                {statusCounts.review}
              </span>
            </button>
            <button
              onClick={() => handleStatusFilterChange("complete", !statusFilters.includes("complete"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                statusFilters.includes("complete")
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>Complete</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                statusFilters.includes("complete")
                  ? "bg-green-200 text-green-700"
                  : "bg-gray-200 text-gray-600"
              }`}>
                {statusCounts.complete}
              </span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-300"></div>

        {/* Priority Filters */}
        <div className="flex items-center space-x-4">
          <h3 className="text-sm font-medium text-gray-900">Priority:</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePriorityFilterChange("critical", !priorityFilters.includes("critical"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                priorityFilters.includes("critical")
                  ? "bg-red-100 text-red-800 border border-red-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>Critical</span>
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button
              onClick={() => handlePriorityFilterChange("high", !priorityFilters.includes("high"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                priorityFilters.includes("high")
                  ? "bg-orange-100 text-orange-800 border border-orange-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>High</span>
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            </button>
            <button
              onClick={() => handlePriorityFilterChange("medium", !priorityFilters.includes("medium"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                priorityFilters.includes("medium")
                  ? "bg-yellow-100 text-yellow-800 border border-yellow-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>Medium</span>
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            </button>
            <button
              onClick={() => handlePriorityFilterChange("low", !priorityFilters.includes("low"))}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                priorityFilters.includes("low")
                  ? "bg-gray-100 text-gray-800 border border-gray-300"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span>Low</span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}