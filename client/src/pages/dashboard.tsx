import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Ticket } from "@shared/schema";
import Header from "@/components/header";
import HorizontalFilters from "@/components/horizontal-filters";
import TicketCard from "@/components/ticket-card";
import NewTicketModal from "@/components/new-ticket-modal";

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilters, setStatusFilters] = useState<string[]>(["todo", "in-progress"]);
  const [priorityFilters, setPriorityFilters] = useState<string[]>(["high", "medium"]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: tickets, isLoading } = useQuery<Ticket[]>({
    queryKey: ["/api/tickets"],
  });

  const filteredTickets = tickets?.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilters.length === 0 || statusFilters.includes(ticket.status);
    const matchesPriority = priorityFilters.length === 0 || priorityFilters.includes(ticket.priority);
    
    return matchesSearch && matchesStatus && matchesPriority;
  }) || [];

  const getStatusCounts = () => {
    if (!tickets) return { todo: 0, inProgress: 0, review: 0, complete: 0 };
    
    return tickets.reduce((acc, ticket) => {
      switch (ticket.status) {
        case "todo":
          acc.todo++;
          break;
        case "in-progress":
          acc.inProgress++;
          break;
        case "review":
          acc.review++;
          break;
        case "complete":
          acc.complete++;
          break;
      }
      return acc;
    }, { todo: 0, inProgress: 0, review: 0, complete: 0 });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          viewMode={viewMode}
          setViewMode={setViewMode}
          totalTickets={tickets?.length || 0}
          onNewTicket={() => setShowModal(true)}
        />
        
        <HorizontalFilters
          statusFilters={statusFilters}
          setStatusFilters={setStatusFilters}
          priorityFilters={priorityFilters}
          setPriorityFilters={setPriorityFilters}
          statusCounts={getStatusCounts()}
        />
        
        <main className="flex-1 p-6">
          {filteredTickets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">
                <i className="fas fa-ticket-alt"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
              <p className="text-gray-600 mb-4">
                {tickets?.length === 0 
                  ? "Get started by creating your first design ticket."
                  : "Try adjusting your search or filter criteria."
                }
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium"
              >
                Create New Ticket
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>
          )}
        </main>
      </div>
      
      {showModal && (
        <NewTicketModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
