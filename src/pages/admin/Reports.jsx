import React from "react";
import {
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  Award,
} from "lucide-react";

const Reports = () => {
  const stats = {
    totalUsers: 1200,
    newUsersThisMonth: 145,
    activeCourses: 85,
    monthlyRevenue: 150000,
    yearlyRevenue: 1800000,
    courseCompletionRate: 75,
    userEngagement: 68,
    instructorPerformance: [
      { id: 1, name: "John Smith", rating: 4.8, courses: 12 },
      { id: 2, name: "Sarah Johnson", rating: 4.7, courses: 8 },
      { id: 3, name: "Michael Lee", rating: 4.6, courses: 10 },
    ],
    topRevenueCourses: [
      { id: 1, title: "Advanced React & Redux", revenue: 45000 },
      { id: 2, title: "Fullstack MERN Bootcamp", revenue: 38000 },
      { id: 3, title: "Python for Data Science", revenue: 35000 },
    ],
    popularCourses: [
      { id: 1, title: "React Basics", enrollments: 320 },
      { id: 2, title: "JavaScript Essentials", enrollments: 270 },
      { id: 3, title: "Fullstack MERN", enrollments: 230 },
      { id: 4, title: "Python Data Analysis", enrollments: 210 },
    ],
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, color }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
      <div className="flex items-center space-x-4">
        <div
          className={`p-3 rounded-full ${color} text-white flex items-center justify-center`}
        >
          <Icon size={22} />
        </div>
        <div>
          <h4 className="text-lg font-semibold">{title}</h4>
          <p className="text-2xl font-bold">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <h2 className="text-4xl font-bold text-white">Reports & Analytics</h2>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Total Users"
          value={stats.totalUsers}
          subtitle={`+${stats.newUsersThisMonth} this month`}
          color="bg-blue-600"
        />
        <StatCard
          icon={BookOpen}
          title="Active Courses"
          value={stats.activeCourses}
          subtitle="Growing library"
          color="bg-green-600"
        />
        <StatCard
          icon={DollarSign}
          title="Monthly Revenue"
          value={`₹${stats.monthlyRevenue.toLocaleString()}`}
          subtitle="This month"
          color="bg-yellow-600"
        />
        <StatCard
          icon={TrendingUp}
          title="Yearly Revenue"
          value={`₹${stats.yearlyRevenue.toLocaleString()}`}
          subtitle="Last 12 months"
          color="bg-purple-600"
        />
      </div>

      {/* Engagement & Completion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Engagement & Completion</h3>
          <p className="mb-2">
            <span className="font-bold">{stats.courseCompletionRate}%</span> course completion rate
          </p>
          <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{ width: `${stats.courseCompletionRate}%` }}
            ></div>
          </div>
          <p className="mb-2">
            <span className="font-bold">{stats.userEngagement}%</span> user engagement
          </p>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{ width: `${stats.userEngagement}%` }}
            ></div>
          </div>
        </div>

        {/* Popular Courses */}
        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Popular Courses</h3>
          <ul className="space-y-3">
            {stats.popularCourses.map((course) => (
              <li
                key={course.id}
                className="flex justify-between border-b border-gray-700 pb-2"
              >
                <span>{course.title}</span>
                <span className="font-semibold">
                  {course.enrollments} Enrollments
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Instructor Performance */}
      <div className="bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">Top Instructors</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.instructorPerformance.map((inst) => (
            <div
              key={inst.id}
              className="bg-gray-700 p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <Award className="text-yellow-500 mb-2" size={24} />
              <h4 className="font-bold">{inst.name}</h4>
              <p>Rating: ⭐ {inst.rating}</p>
              <p>Courses: {inst.courses}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top Revenue Courses */}
      <div className="bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">Top Revenue Courses</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-700">
              <th className="px-4 py-2">Course</th>
              <th className="px-4 py-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {stats.topRevenueCourses.map((course) => (
              <tr
                key={course.id}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="px-4 py-2">{course.title}</td>
                <td className="px-4 py-2 font-semibold">
                  ₹{course.revenue.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
