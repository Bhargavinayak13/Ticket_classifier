import TicketCard from "./TicketCard";

const TicketTable = ({ tickets, onTicketClick }) => {
  if (tickets.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-4xl mb-3">📭</p>
        <p className="text-lg font-medium">No tickets found</p>
        <p className="text-sm">Try adjusting your filters or submit a new ticket</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">ID</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Ticket</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Category</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Priority</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Date</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Suggested Response</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onClick={() => onTicketClick(ticket)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketTable;