import { getPriorityColor, getCategoryColor, getStatusColor } from "../utils/helpers";

const StatusBadge = ({ type, value }) => {
  const getColor = () => {
    if (type === "priority") return getPriorityColor(value);
    if (type === "category") return getCategoryColor(value);
    if (type === "status") return getStatusColor(value);
    return "bg-gray-100 text-gray-700";
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getColor()}`}>
      {value}
    </span>
  );
};

export default StatusBadge;
