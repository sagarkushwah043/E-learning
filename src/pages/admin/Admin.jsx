import React from "react";
import { useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdPeople,
  MdLibraryBooks,
  MdPayment,
  MdPersonPin,
  MdAnalytics,
  MdSettings,
  MdSupportAgent,
  MdReport,
  MdSecurity,
  MdAddCircleOutline,
} from "react-icons/md";

const adminSections = [
  { id: 1, title: "Dashboard", icon: MdDashboard, stats: ["Total Users: 1,250", "Active Courses: 75", "Revenue: ₹12,50,000"], route: "/dashboard" },
  { id: 2, title: "User Management", icon: MdPeople, stats: ["Users: 1,250", "Roles & Permissions Configured", "Recent Activity Logged"], route: "/user-management" },
  { id: 3, title: "Course Management", icon: MdLibraryBooks, stats: ["Courses: 75", "Active Discounts: 5", "Modules & Quizzes Managed"], route: "/course-management" },
  { id: 4, title: "Order & Payment", icon: MdPayment, stats: ["Orders: 450", "Pending Payments: 10", "Refunds: 4"], route: "/order-payment" },
  { id: 5, title: "Instructor Management", icon: MdPersonPin, stats: ["Instructors: 50", "Pending Approvals: 3", "Total Payouts: ₹6,00,000"], route: "/instructor-management" },
  { id: 6, title: "Reports & Analytics", icon: MdAnalytics, stats: ["Completion Rate: 82%", "User Engagement: High", "Monthly Revenue: ₹1,20,000"], route: "/reports-analytics" },
  { id: 7, title: "Site Settings", icon: MdSettings, stats: ["Site Name: E Learning", "Theme: Dark/Light", "Email Templates Configured"], route: "/site-settings" },
  { id: 8, title: "Support & Feedback", icon: MdSupportAgent, stats: ["Open Tickets: 8", "FAQs Updated", "User Rating: 4.5/5"], route: "/support-feedback" },
  { id: 9, title: "Content Moderation", icon: MdReport, stats: ["Pending Comments: 5", "Reported Issues: 2", "Logs Updated"], route: "/content-moderation" },
  { id: 10, title: "Security", icon: MdSecurity, stats: ["2FA Enabled: 600", "Password Resets: 12", "Audit Logs Active"], route: "/security" },
  { id: 11, title: "Create Course", icon: MdAddCircleOutline, stats: ["Launch New Course", "Add Modules & Quizzes", "Set Pricing"], route: "/create-course" },
];

const Admin = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen py-20 px-6 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 bg-clip-text text-transparent">
          Admin Panel
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {adminSections.map(({ id, title, icon: Icon, stats, route }) => (
            <div
              key={id}
              className="group bg-white/20 dark:bg-gray-800/40 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/20 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 text-white shadow-lg group-hover:scale-110 transform transition-transform duration-300">
                  <Icon size={28} />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {title}
                </h2>
              </div>

              {/* Stats */}
              <ul className="text-gray-800 dark:text-gray-300 space-y-1 text-sm">
                {stats.map((stat, idx) => (
                  <li key={idx}>• {stat}</li>
                ))}
              </ul>

              {/* Button */}
              <button
                onClick={() => navigate(route)}
                className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
