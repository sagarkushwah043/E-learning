import React, { useState } from "react";

const dummyInstructors = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Instructor ${i + 1}`,
  email: `instructor${i + 1}@example.com`,
  coursesSubmitted: Math.floor(Math.random() * 15),
  earnings: (Math.random() * 50000).toFixed(0),
  status: i % 4 === 0 ? "Pending Approval" : "Approved",
}));

const InstructorManagement = () => {
  const [instructors, setInstructors] = useState(dummyInstructors);

  const handleApprove = (id) => {
    setInstructors((prev) =>
      prev.map((ins) =>
        ins.id === id ? { ...ins, status: "Approved" } : ins
      )
    );
  };

  const handleReject = (id) => {
    setInstructors((prev) =>
      prev.map((ins) =>
        ins.id === id ? { ...ins, status: "Rejected" } : ins
      )
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100">
      <h2 className="text-3xl font-semibold mb-6">Instructor Management</h2>

      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Name</th>
            <th className="border border-gray-600 px-4 py-2">Email</th>
            <th className="border border-gray-600 px-4 py-2">Courses Submitted</th>
            <th className="border border-gray-600 px-4 py-2">Earnings (₹)</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
            <th className="border border-gray-600 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {instructors.map((ins) => (
            <tr key={ins.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{ins.name}</td>
              <td className="border border-gray-600 px-4 py-2">{ins.email}</td>
              <td className="border border-gray-600 px-4 py-2">{ins.coursesSubmitted}</td>
              <td className="border border-gray-600 px-4 py-2">{ins.earnings}</td>
              <td className={`border border-gray-600 px-4 py-2 font-semibold ${
                ins.status === "Approved" ? "text-green-400" :
                ins.status === "Pending Approval" ? "text-yellow-400" :
                "text-red-400"
              }`}>
                {ins.status}
              </td>
              <td className="border border-gray-600 px-4 py-2 space-x-2">
                {ins.status === "Pending Approval" && (
                  <>
                    <button
                      onClick={() => handleApprove(ins.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(ins.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}
                {(ins.status === "Approved" || ins.status === "Rejected") && (
                  <span className="italic">{ins.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InstructorManagement;
