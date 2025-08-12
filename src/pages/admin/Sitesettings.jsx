import React, { useState } from "react";

const SiteSettings = () => {
  const [settings, setSettings] = useState({
    siteName: "My LMS",
    logoUrl: "online-lesson.png",
    contactEmail: "support@mysite.com",
    themeColor: "#4f46e5",
    footerText: "© 2025 My LMS. All rights reserved.",
    seoDescription: "Best LMS platform for online courses",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved (dummy)");
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow p-6 text-gray-100 max-w-3xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Site Settings</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 font-semibold">Site Name</label>
          <input
            type="text"
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Logo URL</label>
          <input
            type="text"
            name="logoUrl"
            value={settings.logoUrl}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
          />
          <img src={settings.logoUrl} alt="Logo preview" className="mt-2 h-12" />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Contact Email</label>
          <input
            type="email"
            name="contactEmail"
            value={settings.contactEmail}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Theme Color</label>
          <input
            type="color"
            name="themeColor"
            value={settings.themeColor}
            onChange={handleChange}
            className="w-16 h-10 rounded border border-gray-600"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Footer Text</label>
          <input
            type="text"
            name="footerText"
            value={settings.footerText}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">SEO Description</label>
          <textarea
            name="seoDescription"
            value={settings.seoDescription}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-white resize-none"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default SiteSettings;
