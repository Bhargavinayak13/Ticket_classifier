export const generateTicketId = () => {
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `TKT-${number}`;
};

export const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "bg-red-100 text-red-700";
    case "Medium":
      return "bg-yellow-100 text-yellow-700";
    case "Low":
      return "bg-green-100 text-green-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export const getCategoryColor = (category) => {
  switch (category) {
    case "Billing":
      return "bg-purple-100 text-purple-700";
    case "Technical":
      return "bg-blue-100 text-blue-700";
    case "Account":
      return "bg-orange-100 text-orange-700";
    case "General":
      return "bg-gray-100 text-gray-700";
    case "Features":
      return "bg-teal-100 text-teal-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export const getStatusColor = (status) => {
  switch (status) {
    case "Open":
      return "bg-blue-100 text-blue-700";
    case "In Progress":
      return "bg-yellow-100 text-yellow-700";
    case "Resolved":
      return "bg-green-100 text-green-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};
export const exportToCSV = (tickets) => {
  const headers = [
    "ID",
    "Ticket",
    "Category",
    "Priority",
    "Status",
    "Suggested Response",
    "Created At",
  ];

  const rows = tickets.map((t) => [
    t.id,
    `"${t.text.replace(/"/g, "'")}"`,
    t.category,
    t.priority,
    t.status,
    `"${t.suggestedResponse.replace(/"/g, "'")}"`,
    new Date(t.createdAt).toLocaleString(),
  ]);

  const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `tickets_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};