const StatCard = ({ label, count, color }) => (
  <div className={`rounded-2xl p-5 ${color} flex flex-col gap-1`}>
    <p className="text-3xl font-bold">{count}</p>
    <p className="text-sm font-medium opacity-70">{label}</p>
  </div>
);

const Dashboard = ({ tickets }) => {
  const total = tickets.length;
  const high = tickets.filter((t) => t.priority === "High").length;
  const open = tickets.filter((t) => t.status === "Open").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;
  const billing = tickets.filter((t) => t.category === "Billing").length;
  const technical = tickets.filter((t) => t.category === "Technical").length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      <StatCard label="Total Tickets" count={total} color="bg-blue-50 text-blue-700" />
      <StatCard label="High Priority" count={high} color="bg-red-50 text-red-700" />
      <StatCard label="Open" count={open} color="bg-orange-50 text-orange-700" />
      <StatCard label="Resolved" count={resolved} color="bg-green-50 text-green-700" />
      <StatCard label="Billing" count={billing} color="bg-purple-50 text-purple-700" />
      <StatCard label="Technical" count={technical} color="bg-indigo-50 text-indigo-700" />
    </div>
  );
};

export default Dashboard;
