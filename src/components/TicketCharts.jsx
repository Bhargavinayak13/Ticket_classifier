import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

const CATEGORY_COLORS = {
  Billing: "#8b5cf6",
  Technical: "#3b82f6",
  Account: "#f97316",
  General: "#6b7280",
  Features: "#14b8a6",
};

const PRIORITY_COLORS = {
  High: "#ef4444",
  Medium: "#f59e0b",
  Low: "#22c55e",
};

const TicketCharts = ({ tickets }) => {
  const categoryData = ["Billing", "Technical", "Account", "General", "Features"]
    .map((cat) => ({
      name: cat,
      value: tickets.filter((t) => t.category === cat).length,
    }))
    .filter((d) => d.value > 0);

  const priorityData = ["High", "Medium", "Low"].map((pri) => ({
    name: pri,
    value: tickets.filter((t) => t.priority === pri).length,
  }));

  const statusData = ["Open", "In Progress", "Resolved"].map((s) => ({
    name: s,
    value: tickets.filter((t) => t.status === s).length,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

      {/* Category Pie Chart */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">
          Tickets by Category
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {categoryData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || "#ccc"}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-2 mt-2">
          {categoryData.map((entry) => (
            <span key={entry.name} className="text-xs flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: CATEGORY_COLORS[entry.name] }}
              />
              {entry.name} ({entry.value})
            </span>
          ))}
        </div>
      </div>

      {/* Priority Bar Chart */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">
          Tickets by Priority
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={priorityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {priorityData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={PRIORITY_COLORS[entry.name] || "#ccc"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Status Bar Chart */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">
          Tickets by Status
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {statusData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={["#3b82f6", "#f59e0b", "#22c55e"][index]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default TicketCharts;