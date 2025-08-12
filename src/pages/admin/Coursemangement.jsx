import React, { useState } from "react";

const dummyCourses = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `Course Title ${i + 1}`,
  instructor: `Instructor ${((i % 5) + 1)}`,
  price: (299 + i * 10),
  status: i % 3 === 0 ? "Draft" : "Published",
  enrollments: Math.floor(Math.random() * 1000),
  rating: (Math.random() * 5).toFixed(1),
}));

const CourseManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 5;

  const totalPages = Math.ceil(dummyCourses.length / coursesPerPage);
  const indexOfLast = currentPage * coursesPerPage;
  const indexOfFirst = indexOfLast - coursesPerPage;
  const currentCourses = dummyCourses.slice(indexOfFirst, indexOfLast);

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100">
      <h2 className="text-3xl font-semibold mb-6">Course Management</h2>
      <table className="w-full table-auto border-collapse border border-gray-700">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="border border-gray-600 px-4 py-2">Title</th>
            <th className="border border-gray-600 px-4 py-2">Instructor</th>
            <th className="border border-gray-600 px-4 py-2">Price (₹)</th>
            <th className="border border-gray-600 px-4 py-2">Enrollments</th>
            <th className="border border-gray-600 px-4 py-2">Rating</th>
            <th className="border border-gray-600 px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {currentCourses.map(course => (
            <tr key={course.id} className="hover:bg-gray-700">
              <td className="border border-gray-600 px-4 py-2">{course.title}</td>
              <td className="border border-gray-600 px-4 py-2">{course.instructor}</td>
              <td className="border border-gray-600 px-4 py-2">{course.price}</td>
              <td className="border border-gray-600 px-4 py-2">{course.enrollments}</td>
              <td className="border border-gray-600 px-4 py-2">{course.rating}</td>
              <td className={`border border-gray-600 px-4 py-2 font-semibold ${
                course.status === "Published"
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}>
                {course.status}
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
            onClick={() => setCurrentPage(i + 1)}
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

export default CourseManagement;
