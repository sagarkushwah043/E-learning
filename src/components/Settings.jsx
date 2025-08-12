import React, { useState } from "react";

const Settings = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    notifications: {
      courseUpdates: true,
      newsletters: false,
      promotions: false,
    },
    darkMode: false,
    language: "en",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name in formData.notifications) {
      setFormData((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          [name]: checked,
        },
      }));
    } else if (name === "darkMode") {
      setFormData((prev) => ({ ...prev, darkMode: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here (API calls, validation, etc.)
    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 px-6">
      <div className="max-w-5xl mx-auto bg-white/30 dark:bg-gray-800/40 backdrop-blur-lg rounded-xl p-10 shadow-lg border border-white/20 dark:border-gray-700">
        <h1 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 bg-clip-text text-transparent text-center">
          Account Settings
        </h1>

        <form onSubmit={handleSubmit} className="space-y-12 text-gray-900 dark:text-gray-100">
          {/* Profile Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-600 pb-2">
              Profile Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="username" className="block mb-2 font-medium">
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Your username"
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 font-medium">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
            </div>
          </section>

          {/* Account Security */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-600 pb-2">
              Account Security
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="currentPassword" className="block mb-2 font-medium">
                  Current Password
                </label>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <label htmlFor="newPassword" className="block mb-2 font-medium">
                  New Password
                </label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block mb-2 font-medium">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-600 pb-2">
              Notifications
            </h2>

            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="courseUpdates"
                  checked={formData.notifications.courseUpdates}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-pink-500 focus:ring-pink-400"
                />
                <span>Course updates and new lessons</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="newsletters"
                  checked={formData.notifications.newsletters}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-pink-500 focus:ring-pink-400"
                />
                <span>Monthly newsletters</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="promotions"
                  checked={formData.notifications.promotions}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-pink-500 focus:ring-pink-400"
                />
                <span>Special promotions and offers</span>
              </label>
            </div>
          </section>

          {/* Preferences */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 dark:border-gray-600 pb-2">
              Preferences
            </h2>

            <div className="space-y-6 max-w-md">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="darkMode"
                  checked={formData.darkMode}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-pink-500 focus:ring-pink-400"
                />
                <span>Enable Dark Mode</span>
              </label>

              <div>
                <label htmlFor="language" className="block mb-2 font-medium">
                  Language
                </label>
                <select
                  id="language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/80 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </section>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 text-white font-bold py-3 rounded-md shadow-md hover:brightness-110 transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
