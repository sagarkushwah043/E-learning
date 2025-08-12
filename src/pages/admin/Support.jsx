import React, { useState } from "react";

const dummyTickets = Array.from({ length: 15 }, (_, i) => ({
  id: 1000 + i,
  user: `User ${i + 1}`,
  subject: `Issue with Course ${((i % 5) + 1)}`,
  status: ["Open", "In Progress", "Closed"][i % 3],
  date: new Date(Date.now() - i * 3600000).toLocaleString(),
}));

const Support = () => {
  const [tickets, setTickets] = useState(dummyTickets);
  const [filter, setFilter] = useState("All");

  const filteredTickets =
    filter === "All" ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100">
      <h2 className="text-3xl font-semibold mb-6">Support & Feedback</h2>

      <div className="mb-4">
        <label className="mr-2 font-semibold">Filter by Status:</label>
        <select
          className="bg-gray-700 text-white px-3 py-1 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>
      </div>

      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Ticket ID</th>
            <th className="border border-gray-600 px-4 py-2">User</th>
            <th className="border border-gray-600 px-4 py-2">Subject</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
            <th className="border border-gray-600 px-4 py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredTickets.map(ticket => (
            <tr key={ticket.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{ticket.id}</td>
              <td className="border border-gray-600 px-4 py-2">{ticket.user}</td>
              <td className="border border-gray-600 px-4 py-2">{ticket.subject}</td>
              <td className={`border border-gray-600 px-4 py-2 font-semibold ${
                ticket.status === "Open" ? "text-red-400" :
                ticket.status === "In Progress" ? "text-yellow-400" :
                "text-green-400"
              }`}>{ticket.status}</td>
              <td className="border border-gray-600 px-4 py-2">{ticket.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Support;
