import React, { useState } from "react";

const dummyOrders = Array.from({ length: 30 }, (_, i) => ({
  id: 1000 + i,
  user: `User ${i + 1}`,
  course: `Course Title ${((i % 10) + 1)}`,
  amount: (299 + (i % 10) * 20),
  date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
  status: ["Completed", "Pending", "Refunded"][i % 3],
  paymentMethod: ["UPI", "Credit Card", "Net Banking"][i % 3],
}));

const OrderPayment = () => {
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredOrders =
    filterStatus === "All"
      ? dummyOrders
      : dummyOrders.filter(order => order.status === filterStatus);

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100">
      <h2 className="text-3xl font-semibold mb-6">Order & Payment Management</h2>

      <div className="mb-4">
        <label className="mr-2 font-semibold">Filter by Status:</label>
        <select
          className="bg-gray-700 text-white px-3 py-1 rounded"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
          <option>Refunded</option>
        </select>
      </div>

      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Order ID</th>
            <th className="border border-gray-600 px-4 py-2">User</th>
            <th className="border border-gray-600 px-4 py-2">Course</th>
            <th className="border border-gray-600 px-4 py-2">Amount (₹)</th>
            <th className="border border-gray-600 px-4 py-2">Date</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
            <th className="border border-gray-600 px-4 py-2">Payment Method</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{order.id}</td>
              <td className="border border-gray-600 px-4 py-2">{order.user}</td>
              <td className="border border-gray-600 px-4 py-2">{order.course}</td>
              <td className="border border-gray-600 px-4 py-2">{order.amount}</td>
              <td className="border border-gray-600 px-4 py-2">{order.date}</td>
              <td
                className={`border border-gray-600 px-4 py-2 font-semibold ${
                  order.status === "Completed"
                    ? "text-green-400"
                    : order.status === "Pending"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {order.status}
              </td>
              <td className="border border-gray-600 px-4 py-2">{order.paymentMethod}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderPayment;
