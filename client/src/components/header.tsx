interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
  totalTickets: number;
  onNewTicket: () => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode,
  totalTickets,
  onNewTicket,
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-ticket-alt text-white text-sm"></i>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">DesignTracker</h1>
              <p className="text-xs text-gray-500">Design Ticket Manager</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
            {totalTickets} total tickets
          </span>
        </div>
        <div className="flex items-center space-x-3">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-search text-gray-400 text-sm"></i>
            </div>
          </div>
          
          {/* View Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                viewMode === "grid"
                  ? "bg-white shadow-sm text-gray-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <i className="fas fa-th mr-1"></i> Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-white shadow-sm text-gray-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <i className="fas fa-list mr-1"></i> List
            </button>
          </div>
          
          {/* New Ticket Button */}
          <button
            onClick={onNewTicket}
            className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <i className="fas fa-plus"></i>
            <span>New Ticket</span>
          </button>
        </div>
      </div>
    </header>
  );
}
