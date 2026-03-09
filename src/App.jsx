import { useState,useEffect } from "react";
import { mockTickets } from "./data/mockTickets";
import { classifyTicket } from "./services/GroqService";
import { generateTicketId,exportToCSV } from "./utils/helpers";
import Dashboard from "./components/Dashboard";
import FilterBar from "./components/FilterBar";
import TicketForm from "./components/TicketForm";
import TicketTable from "./components/TicketTable";
import TicketModal from "./components/TicketModal";
import TicketCharts from "./components/TicketCharts";

function App() {
  //const [tickets, setTickets] = useState(mockTickets);
  const [tickets, setTickets] = useState(() => {
  const saved = localStorage.getItem("tickets");
  return saved ? JSON.parse(saved) : mockTickets;
});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ category: "All", priority: "All", status: "All" });
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}, [tickets]);

  const showToast = (message, color = "green") => {
    setToast({ message, color });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (text) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await classifyTicket(text);
      const newTicket = {
        id: generateTicketId(),
        text,
        category: result.category,
        priority: result.priority,
        status: "Open",
        suggestedResponse: result.suggestedResponse,
        createdAt: new Date().toISOString(),
      };
      setTickets((prev) => [newTicket, ...prev]);
      showToast("✅ Ticket classified successfully!");
    } catch (err) {
      setError("AI classification failed. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
    setSelectedTicket((prev) => prev ? { ...prev, status: newStatus } : null);
    showToast(`Status updated to ${newStatus}`);
  };

  const handleDelete = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
    showToast("🗑️ Ticket deleted", "red");
  };

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  const filteredTickets = tickets.filter((ticket) => {
  const matchSearch =
    ticket.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
  const matchCategory = filters.category === "All" || ticket.category === filters.category;
  const matchPriority = filters.priority === "All" || ticket.priority === filters.priority;
  const matchStatus = filters.status === "All" || ticket.status === filters.status;
  return matchSearch && matchCategory && matchPriority && matchStatus;
});
  <div className="flex items-center justify-between mb-3">
  <p className="text-sm text-gray-500">
    Showing <span className="font-semibold text-gray-700">{filteredTickets.length}</span> of{" "}
    <span className="font-semibold text-gray-700">{tickets.length}</span> tickets
  </p>
  <div className="flex items-center gap-3">
    <p className="text-xs text-gray-400">Click any row to view details</p>
    <button
      onClick={() => exportToCSV(filteredTickets)}
      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-xl transition-all"
    >
      ⬇️ Export CSV
    </button>
  </div>
</div>

  return (
    <div className="min-h-screen bg-gray-50">

      
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-semibold transition-all ${
          toast.color === "red" ? "bg-red-500" : "bg-green-500"
        }`}>
          {toast.message}
        </div>
      )}

      {/* Modal */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-100 shadow-sm mb-8">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">🎫 AI Support Ticket Classifier</h1>
            <p className="text-sm text-gray-400 mt-1">Powered by Groq AI — Auto classify, prioritize and respond</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-blue-600">{tickets.length} Total Tickets</p>
            <p className="text-xs text-gray-400">{tickets.filter((t) => t.status === "Open").length} Open</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <Dashboard tickets={tickets} />
        <TicketForm onSubmit={handleSubmit} isLoading={isLoading} />
        <TicketCharts tickets={tickets} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6">
            ⚠️ {error}
          </div>
        )}

        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filteredTickets.length}</span> of{" "}
            <span className="font-semibold text-gray-700">{tickets.length}</span> tickets
          </p>
          <p className="text-xs text-gray-400">Click any row to view details</p>
        </div>

        <TicketTable tickets={filteredTickets} onTicketClick={setSelectedTicket} />
      </div>
    </div>
  );
}

export default App;
