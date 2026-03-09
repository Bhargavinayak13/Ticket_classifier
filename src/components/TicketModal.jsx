import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/helpers";

const TicketModal = ({ ticket, onClose, onStatusChange, onDelete }) => {
  if (!ticket) return null;

  const statuses = ["Open", "In Progress", "Resolved"];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative">


        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold"
        >
          ×
        </button>

        {/* Header */}
        <div className="mb-4">
          <p className="text-xs text-gray-400 font-mono mb-1">{ticket.id}</p>
          <h2 className="text-lg font-bold text-gray-800">{ticket.text}</h2>
          <p className="text-xs text-gray-400 mt-1">{formatDate(ticket.createdAt)}</p>
        </div>

        {/* Badges */}
        <div className="flex gap-2 mb-6">
          <StatusBadge type="category" value={ticket.category} />
          <StatusBadge type="priority" value={ticket.priority} />
          <StatusBadge type="status" value={ticket.status} />
        </div>

        {/* Suggested Response */}
        <div className="bg-blue-50 rounded-xl p-4 mb-6">
          <p className="text-xs font-semibold text-blue-400 uppercase mb-1">
            AI Suggested Response
          </p>
          <p className="text-sm text-blue-800">{ticket.suggestedResponse}</p>
        </div>

        {/* Status Changer */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
            Change Status
          </p>
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => onStatusChange(ticket.id, s)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  ticket.status === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => {
            onDelete(ticket.id);
            onClose();
          }}
          className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-semibold text-sm hover:bg-red-100 transition-all"
        >
          🗑️ Delete Ticket
        </button>

      </div>
    </div>
  );
};

export default TicketModal;