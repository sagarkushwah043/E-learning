import React, { useState } from "react";

const dummyComments = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  user: `User ${i + 1}`,
  comment: `This is a sample comment for course ${(i % 10) + 1}.`,
  status: ["Pending", "Approved", "Rejected"][i % 3],
  reported: i % 5 === 0,
}));

const ContentModeration = () => {
  const [comments, setComments] = useState(dummyComments);

  const approveComment = (id) => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Approved" } : c))
    );
  };

  const rejectComment = (id) => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Rejected" } : c))
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100">
      <h2 className="text-3xl font-semibold mb-6">Content Moderation</h2>
      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">User</th>
            <th className="border border-gray-600 px-4 py-2">Comment</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
            <th className="border border-gray-600 px-4 py-2">Reported</th>
            <th className="border border-gray-600 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {comments.map(c => (
            <tr key={c.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{c.user}</td>
              <td className="border border-gray-600 px-4 py-2">{c.comment}</td>
              <td className={`border border-gray-600 px-4 py-2 font-semibold ${
                c.status === "Approved" ? "text-green-400" :
                c.status === "Rejected" ? "text-red-400" :
                "text-yellow-400"
              }`}>{c.status}</td>
              <td className="border border-gray-600 px-4 py-2">
                {c.reported ? (
                  <span className="text-red-400 font-bold">Yes</span>
                ) : (
                  "No"
                )}
              </td>
              <td className="border border-gray-600 px-4 py-2 space-x-2">
                {c.status === "Pending" && (
                  <>
                    <button
                      onClick={() => approveComment(c.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => rejectComment(c.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}
                {(c.status === "Approved" || c.status === "Rejected") && (
                  <span className="italic">{c.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContentModeration;
