import React, { useState } from "react";

const dummyUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Student", status: "Active" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Instructor", status: "Active" },
  { id: 3, name: "Carol Williams", email: "carol@example.com", role: "Admin", status: "Inactive" },
  { id: 4, name: "David Brown", email: "david@example.com", role: "Student", status: "Active" },
  { id: 5, name: "Eva Green", email: "eva@example.com", role: "Instructor", status: "Active" },
  { id: 6, name: "Frank Harris", email: "frank@example.com", role: "Student", status: "Inactive" },
  { id: 7, name: "Grace Lee", email: "grace@example.com", role: "Instructor", status: "Active" },
  { id: 8, name: "Henry Adams", email: "henry@example.com", role: "Student", status: "Active" },
  { id: 9, name: "Ivy Turner", email: "ivy@example.com", role: "Student", status: "Inactive" },
  { id: 10, name: "Jack White", email: "jack@example.com", role: "Admin", status: "Active" },
  { id: 11, name: "Karen Scott", email: "karen@example.com", role: "Instructor", status: "Active" },
  { id: 12, name: "Leo Brooks", email: "leo@example.com", role: "Student", status: "Active" },
  { id: 13, name: "Mia Collins", email: "mia@example.com", role: "Instructor", status: "Inactive" },
  { id: 14, name: "Noah King", email: "noah@example.com", role: "Student", status: "Active" },
  { id: 15, name: "Olivia Baker", email: "olivia@example.com", role: "Student", status: "Active" },
  { id: 16, name: "Paul Green", email: "paul@example.com", role: "Instructor", status: "Active" },
  { id: 17, name: "Quinn Hall", email: "quinn@example.com", role: "Admin", status: "Inactive" },
  { id: 18, name: "Rachel Young", email: "rachel@example.com", role: "Student", status: "Active" },
  { id: 19, name: "Sam Carter", email: "sam@example.com", role: "Instructor", status: "Active" },
  { id: 20, name: "Tina Foster", email: "tina@example.com", role: "Student", status: "Inactive" },
];

const UserManagement = () => {
  const [users, setUsers] = useState(dummyUsers);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const totalPages = Math.ceil(users.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleEdit = (id) => {
    alert(`Edit user with ID: ${id} (Functionality not implemented yet)`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6">User Management</h2>

      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Name</th>
            <th className="border border-gray-600 px-4 py-2">Email</th>
            <th className="border border-gray-600 px-4 py-2">Role</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
            <th className="border border-gray-600 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user) => (
            <tr key={user.id} className="hover:bg-gray-700 transition">
              <td className="border border-gray-600 px-4 py-2">{user.name}</td>
              <td className="border border-gray-600 px-4 py-2">{user.email}</td>
              <td className="border border-gray-600 px-4 py-2">{user.role}</td>
              <td className="border border-gray-600 px-4 py-2">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                    user.status === "Active"
                      ? "bg-green-600 text-green-100"
                      : "bg-red-600 text-red-100"
                  }`}
                >
                  {user.status}
                </span>
              </td>
              <td className="border border-gray-600 px-4 py-2 space-x-2">
                <button
                  onClick={() => handleEdit(user.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-4 flex justify-center space-x-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
