import React, { useState } from "react";

const dummyAuditLogs = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  action: ["Login", "Password Change", "2FA Setup", "User Creation"][i % 4],
  user: `Admin ${((i % 5) + 1)}`,
  date: new Date(Date.now() - i * 3600000).toLocaleString(),
  status: ["Success", "Failed"][i % 2],
}));

const Security = () => {
  const [logs] = useState(dummyAuditLogs);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  const toggleTwoFA = () => {
    setTwoFAEnabled((prev) => !prev);
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Security & Access Control</h2>

      <div className="mb-6 flex items-center space-x-6">
        <div>
          <h3 className="font-semibold text-xl mb-2">Two-Factor Authentication (2FA)</h3>
          <p className="mb-2">
            Two-Factor Authentication adds an extra layer of security to your account.
          </p>
          <button
            onClick={toggleTwoFA}
            className={`px-6 py-2 rounded ${
              twoFAEnabled ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
            } text-white`}
          >
            {twoFAEnabled ? "Disable 2FA" : "Enable 2FA"}
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-xl mb-4">Audit Logs</h3>

      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Action</th>
            <th className="border border-gray-600 px-4 py-2">User</th>
            <th className="border border-gray-600 px-4 py-2">Date</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{log.action}</td>
              <td className="border border-gray-600 px-4 py-2">{log.user}</td>
              <td className="border border-gray-600 px-4 py-2">{log.date}</td>
              <td className={`border border-gray-600 px-4 py-2 font-semibold ${
                log.status === "Success" ? "text-green-400" : "text-red-400"
              }`}>{log.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Security;
