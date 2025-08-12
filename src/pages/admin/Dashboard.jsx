import React from "react";
import { useNavigate } from "react-router-dom";

const summaryStats = [
  { label: "Total Users", value: "1,250", icon: "👥", color: "bg-blue-500" },
  { label: "Active Courses", value: "75", icon: "📚", color: "bg-green-500" },
  { label: "Revenue (₹)", value: "₹12,50,000", icon: "💰", color: "bg-yellow-500" },
  { label: "Active Sessions", value: "120", icon: "🕒", color: "bg-purple-500" },
];

const recentActivities = [
  "User John Doe completed React Basics course.",
  "Instructor Jane Smith submitted a new course: Advanced Node.js.",
  "Payment of ₹499 received from user Mike.",
  "New user signup: Alice Johnson.",
  "Course discount applied to Redux Toolkit course.",
  "User Mike requested password reset.",
  "System backup completed successfully.",
  "Admin updated site theme to Dark Mode.",
];

const courseCompletionRates = [
  { course: "React Basics", rate: 85 },
  { course: "JavaScript Essentials", rate: 78 },
  { course: "Node.js Fundamentals", rate: 62 },
  { course: "Redux Toolkit", rate: 90 },
  { course: "Next.js", rate: 75 },
];

const revenueByMonth = [
  { month: "Jan", revenue: 100000 },
  { month: "Feb", revenue: 120000 },
  { month: "Mar", revenue: 90000 },
  { month: "Apr", revenue: 150000 },
  { month: "May", revenue: 140000 },
  { month: "Jun", revenue: 130000 },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto p-6 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Admin Dashboard</h1>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {summaryStats.map(({ label, value, icon, color }) => (
          <div
            key={label}
            className={`flex items-center p-5 rounded-lg shadow-md text-white ${color}`}
          >
            <div className="text-4xl mr-4">{icon}</div>
            <div>
              <p className="text-2xl font-semibold">{value}</p>
              <p>{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Recent Activities</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 max-h-72 overflow-y-auto">
            {recentActivities.map((activity, idx) => (
              <li key={idx}>{activity}</li>
            ))}
          </ul>
        </section>

        {/* Course Completion Rates */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Course Completion Rates</h2>
          <div className="space-y-4">
            {courseCompletionRates.map(({ course, rate }) => (
              <div key={course}>
                <div className="flex justify-between mb-1 text-gray-900 dark:text-white">
                  <span>{course}</span>
                  <span>{rate}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                  <div
                    className="bg-green-500 h-4 rounded-full"
                    style={{ width: `${rate}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Revenue Chart */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Revenue By Month</h2>
          <svg viewBox="0 0 320 150" className="w-full h-40" aria-label="Revenue Bar Chart">
            {revenueByMonth.map(({ month, revenue }, idx) => {
              const barHeight = (revenue / 150000) * 120; // Scale for height
              const barX = idx * 32 + 20;
              const barY = 130 - barHeight;
              return (
                <g key={month}>
                  <rect
                    x={barX}
                    y={barY}
                    width="20"
                    height={barHeight}
                    fill="#4F46E5"
                    rx="3"
                    ry="3"
                  />
                  <text
                    x={barX + 10}
                    y="145"
                    fontSize="12"
                    fill="#9CA3AF"
                    textAnchor="middle"
                  >
                    {month}
                  </text>
                </g>
              );
            })}
            <text x="0" y="15" fontSize="14" fill="#9CA3AF">₹</text>
          </svg>
        </section>
      </div>

      {/* Quick Actions */}
      <section className="mt-10 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/create-course")}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-md shadow transition"
          >
            Create New Course
          </button>
          <button
            onClick={() => navigate("/reports-analytics")}
            className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md shadow transition"
          >
            View Reports
          </button>
          <button
            onClick={() => navigate("/site-settings")}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-md shadow transition"
          >
            Site Settings
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
