import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Ticket } from "@shared/schema";
import TicketCard from "@/components/ticket-card";

interface KanbanBoardProps {
  tickets: Ticket[];
  filteredTickets: Ticket[];
  onNewTicket: () => void;
}

const statusColumns = [
  { id: "todo", title: "To Do", color: "bg-gray-100 border-gray-300" },
  { id: "in-progress", title: "In Progress", color: "bg-blue-100 border-blue-300" },
  { id: "review", title: "Review", color: "bg-yellow-100 border-yellow-300" },
  { id: "complete", title: "Complete", color: "bg-green-100 border-green-300" },
];

export default function KanbanBoard({ tickets, filteredTickets, onNewTicket }: KanbanBoardProps) {
  const [draggedTicket, setDraggedTicket] = useState<Ticket | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const response = await apiRequest("PATCH", `/api/tickets/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tickets"] });
      toast({
        title: "Success",
        description: "Ticket status updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update ticket status",
        variant: "destructive",
      });
    },
  });

  const handleDragStart = (e: React.DragEvent, ticket: Ticket) => {
    setDraggedTicket(ticket);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedTicket(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    setDragOverColumn(null);
    
    if (draggedTicket && draggedTicket.status !== newStatus) {
      updateMutation.mutate({ id: draggedTicket.id, status: newStatus });
    }
    setDraggedTicket(null);
  };

  const getTicketsForColumn = (status: string) => {
    return filteredTickets.filter(ticket => ticket.status === status);
  };

  const getColumnStats = (status: string) => {
    const columnTickets = getTicketsForColumn(status);
    const totalTickets = tickets.filter(ticket => ticket.status === status).length;
    return { showing: columnTickets.length, total: totalTickets };
  };

  if (filteredTickets.length === 0 && tickets?.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <i className="fas fa-ticket-alt text-4xl text-gray-400"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to DesignTracker</h3>
          <p className="text-gray-600 mb-6 max-w-md">
            Get started by creating your first design ticket. Organize your work with our drag-and-drop kanban board.
          </p>
          <button
            onClick={onNewTicket}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 mx-auto transition-colors"
          >
            <i className="fas fa-plus"></i>
            <span>Create Your First Ticket</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex space-x-6 h-full overflow-x-auto pb-6">
      {statusColumns.map((column) => {
        const columnTickets = getTicketsForColumn(column.id);
        const stats = getColumnStats(column.id);
        const isDragOver = dragOverColumn === column.id;
        
        return (
          <div
            key={column.id}
            data-testid={`column-${column.id}`}
            className={`flex-shrink-0 w-80 bg-gray-50 rounded-lg border-2 transition-colors ${
              isDragOver 
                ? `${column.color} border-dashed` 
                : "border-transparent"
            }`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {stats.showing}
                    {stats.showing !== stats.total && (
                      <span className="text-gray-400">/{stats.total}</span>
                    )}
                  </span>
                  {column.id === "todo" && (
                    <button
                      data-testid="button-add-ticket"
                      onClick={onNewTicket}
                      className="w-6 h-6 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center text-xs transition-colors"
                      title="Add new ticket"
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Column Content */}
            <div className="p-4 space-y-4 min-h-96">
              {columnTickets.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                  {filteredTickets.length === 0 && tickets?.length > 0
                    ? "No matching tickets"
                    : column.id === "todo"
                    ? "Drop tickets here or create new ones"
                    : "Drop tickets here"}
                </div>
              ) : (
                columnTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    data-testid={`ticket-${ticket.id}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, ticket)}
                    onDragEnd={handleDragEnd}
                    className={`cursor-move transition-opacity ${
                      draggedTicket?.id === ticket.id ? "opacity-50" : "opacity-100"
                    }`}
                  >
                    <TicketCard ticket={ticket} />
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}