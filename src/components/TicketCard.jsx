import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/helpers";

const TicketCard = ({ ticket, onClick }) => {
  return (
    <tr
      onClick={onClick}
      className="border-b border-gray-100 hover:bg-blue-50 transition-colors cursor-pointer"
    >
      <td className="py-4 px-4 text-sm font-mono text-gray-500">{ticket.id}</td>
      <td className="py-4 px-4 text-sm text-gray-800 max-w-xs">
        <p className="truncate">{ticket.text}</p>
      </td>
      <td className="py-4 px-4">
        <StatusBadge type="category" value={ticket.category} />
      </td>
      <td className="py-4 px-4">
        <StatusBadge type="priority" value={ticket.priority} />
      </td>
      <td className="py-4 px-4">
        <StatusBadge type="status" value={ticket.status} />
      </td>
      <td className="py-4 px-4 text-sm text-gray-500">
        {formatDate(ticket.createdAt)}
      </td>
      <td className="py-4 px-4 text-sm text-gray-600 max-w-xs">
        <p className="truncate italic">{ticket.suggestedResponse}</p>
      </td>
    </tr>
  );
};

export default TicketCard;