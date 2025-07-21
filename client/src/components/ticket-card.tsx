import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Ticket } from "@shared/schema";

interface TicketCardProps {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: TicketCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/tickets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tickets"] });
      toast({
        title: "Success",
        description: "Ticket deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete ticket",
        variant: "destructive",
      });
    },
  });

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setIsDeleting(true);
      await deleteMutation.mutateAsync(ticket.id);
      setIsDeleting(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-500";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "todo":
        return {
          className: "bg-gray-100 text-gray-800",
          icon: "fas fa-clock",
          label: "To Do"
        };
      case "in-progress":
        return {
          className: "bg-blue-100 text-blue-800",
          icon: "fas fa-play",
          label: "In Progress"
        };
      case "review":
        return {
          className: "bg-yellow-100 text-yellow-800",
          icon: "fas fa-eye",
          label: "Review"
        };
      case "complete":
        return {
          className: "bg-green-100 text-green-800",
          icon: "fas fa-check",
          label: "Complete"
        };
      default:
        return {
          className: "bg-gray-100 text-gray-800",
          icon: "fas fa-clock",
          label: "To Do"
        };
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return dateString;
    }
  };

  const getAssigneeInitials = (assignee: string | null) => {
    if (!assignee) return "UN";
    return assignee
      .split(" ")
      .map(name => name.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const statusConfig = getStatusConfig(ticket.status);
  const formattedDate = formatDate(ticket.dueDate);
  const isOverdue = ticket.dueDate && new Date(ticket.dueDate) < new Date() && ticket.status !== "complete";

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-medium text-gray-500 capitalize">
                {ticket.category?.replace("-", "/")}
              </span>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span className="text-xs text-gray-500">#DT-{String(ticket.id).padStart(3, "0")}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {ticket.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2">
              {ticket.description}
            </p>
          </div>
          <div className="flex items-center space-x-1 ml-4">
            <span
              className={`w-3 h-3 rounded-full ${getPriorityColor(ticket.priority)}`}
              title={`${ticket.priority.charAt(0).toUpperCase()}${ticket.priority.slice(1)} Priority`}
            ></span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.className}`}>
            <i className={`${statusConfig.icon} mr-1 text-xs`}></i>
            {statusConfig.label}
          </span>
          {formattedDate && (
            <span className={`text-xs ${isOverdue ? "text-red-500" : "text-gray-500"}`}>
              {ticket.status === "complete" ? "Completed:" : "Due:"} {formattedDate}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-gray-700">
                {getAssigneeInitials(ticket.assignee)}
              </span>
            </div>
            <span className="text-sm text-gray-600">
              {ticket.assignee || "Unassigned"}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              className="p-1.5 text-gray-400 hover:text-gray-600 rounded-md transition-colors"
              title="Edit ticket"
            >
              <i className="fas fa-edit text-sm"></i>
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1.5 text-gray-400 hover:text-red-600 rounded-md transition-colors disabled:opacity-50"
              title="Delete ticket"
            >
              <i className={`fas ${isDeleting ? "fa-spinner fa-spin" : "fa-trash"} text-sm`}></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
