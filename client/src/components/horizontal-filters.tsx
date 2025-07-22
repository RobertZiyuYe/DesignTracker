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
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={statusFilters.includes("todo")}
                onChange={(e) => handleStatusFilterChange("todo", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">To Do</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {statusCounts.todo}
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={statusFilters.includes("in-progress")}
                onChange={(e) => handleStatusFilterChange("in-progress", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">In Progress</span>
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                {statusCounts.inProgress}
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={statusFilters.includes("review")}
                onChange={(e) => handleStatusFilterChange("review", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">Review</span>
              <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
                {statusCounts.review}
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={statusFilters.includes("complete")}
                onChange={(e) => handleStatusFilterChange("complete", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">Complete</span>
              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                {statusCounts.complete}
              </span>
            </label>
          </div>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-300"></div>

        {/* Priority Filters */}
        <div className="flex items-center space-x-4">
          <h3 className="text-sm font-medium text-gray-900">Priority:</h3>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={priorityFilters.includes("critical")}
                onChange={(e) => handlePriorityFilterChange("critical", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">Critical</span>
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={priorityFilters.includes("high")}
                onChange={(e) => handlePriorityFilterChange("high", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">High</span>
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={priorityFilters.includes("medium")}
                onChange={(e) => handlePriorityFilterChange("medium", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">Medium</span>
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={priorityFilters.includes("low")}
                onChange={(e) => handlePriorityFilterChange("low", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-700">Low</span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}