import { Link, useLocation } from "wouter";

interface SidebarProps {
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

export default function Sidebar({
  statusFilters,
  setStatusFilters,
  priorityFilters,
  setPriorityFilters,
  statusCounts,
}: SidebarProps) {
  const [location] = useLocation();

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
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-ticket-alt text-white text-sm"></i>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">DesignTracker</h1>
            <p className="text-xs text-gray-500">Design Ticket Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/">
          <a className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium ${
            location === "/" 
              ? "bg-primary-light text-primary-dark" 
              : "text-gray-700 hover:bg-gray-100"
          }`}>
            <i className="fas fa-th-large w-4"></i>
            <span>Dashboard</span>
          </a>
        </Link>
      </nav>

      {/* Filter Section */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Filter by Status</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={statusFilters.includes("todo")}
              onChange={(e) => handleStatusFilterChange("todo", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">To Do</span>
            <span className="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {statusCounts.todo}
            </span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={statusFilters.includes("in-progress")}
              onChange={(e) => handleStatusFilterChange("in-progress", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">In Progress</span>
            <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
              {statusCounts.inProgress}
            </span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={statusFilters.includes("review")}
              onChange={(e) => handleStatusFilterChange("review", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">Review</span>
            <span className="ml-auto text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
              {statusCounts.review}
            </span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={statusFilters.includes("complete")}
              onChange={(e) => handleStatusFilterChange("complete", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">Complete</span>
            <span className="ml-auto text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
              {statusCounts.complete}
            </span>
          </label>
        </div>
      </div>

      {/* Filter by Priority */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Filter by Priority</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={priorityFilters.includes("critical")}
              onChange={(e) => handlePriorityFilterChange("critical", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">Critical</span>
            <span className="ml-auto w-2 h-2 bg-red-500 rounded-full"></span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={priorityFilters.includes("high")}
              onChange={(e) => handlePriorityFilterChange("high", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">High</span>
            <span className="ml-auto w-2 h-2 bg-orange-500 rounded-full"></span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={priorityFilters.includes("medium")}
              onChange={(e) => handlePriorityFilterChange("medium", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">Medium</span>
            <span className="ml-auto w-2 h-2 bg-yellow-500 rounded-full"></span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={priorityFilters.includes("low")}
              onChange={(e) => handlePriorityFilterChange("low", e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="ml-2 text-sm text-gray-700">Low</span>
            <span className="ml-auto w-2 h-2 bg-gray-400 rounded-full"></span>
          </label>
        </div>
      </div>
    </div>
  );
}
