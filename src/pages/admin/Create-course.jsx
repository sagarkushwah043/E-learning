import React, { useState } from "react";

const CreateCourse = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [modules, setModules] = useState([{ id: 1, name: "" }]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleModuleChange = (id, value) => {
    setModules((prev) =>
      prev.map((mod) => (mod.id === id ? { ...mod, name: value } : mod))
    );
  };

  const addModule = () => {
    setModules((prev) => [...prev, { id: prev.length + 1, name: "" }]);
  };

  const removeModule = (id) => {
    setModules((prev) => prev.filter((mod) => mod.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      alert("Course created successfully!");
      setTitle("");
      setDescription("");
      setPrice("");
      setImageUrl("");
      setModules([{ id: 1, name: "" }]);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen py-20 px-6 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10 bg-white/20 dark:bg-gray-800/40 backdrop-blur-md rounded-2xl shadow-lg p-8 border border-white/20 dark:border-gray-700">
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 bg-clip-text text-transparent">
          Create New Course
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Course Title */}
          <div>
            <label
              htmlFor="title"
              className="block mb-2 font-medium text-gray-900 dark:text-gray-200"
            >
              Course Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 dark:bg-gray-900/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              placeholder="Enter course title"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block mb-2 font-medium text-gray-900 dark:text-gray-200"
            >
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 dark:bg-gray-900/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition resize-y"
              placeholder="Write course description"
            />
          </div>

          {/* Price */}
          <div>
            <label
              htmlFor="price"
              className="block mb-2 font-medium text-gray-900 dark:text-gray-200"
            >
              Price (₹)
            </label>
            <input
              id="price"
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="w-40 px-4 py-3 border border-white/30 rounded-lg bg-white/10 dark:bg-gray-900/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              placeholder="0"
            />
          </div>

          {/* Image URL */}
          <div>
            <label
              htmlFor="imageUrl"
              className="block mb-2 font-medium text-gray-900 dark:text-gray-200"
            >
              Image URL
            </label>
            <input
              id="imageUrl"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-4 py-3 border border-white/30 rounded-lg bg-white/10 dark:bg-gray-900/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Modules */}
          <div>
            <label className="block mb-2 font-medium text-gray-900 dark:text-gray-200">
              Modules
            </label>
            {modules.map(({ id, name }, index) => (
              <div key={id} className="flex items-center mb-3 space-x-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleModuleChange(id, e.target.value)}
                  required
                  placeholder={`Module ${index + 1} title`}
                  className="flex-grow px-4 py-3 border border-white/30 rounded-lg bg-white/10 dark:bg-gray-900/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                />
                {modules.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeModule(id)}
                    className="text-red-400 hover:text-red-500 font-bold px-2 text-xl transition"
                    aria-label="Remove module"
                  >
                    &times;
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addModule}
              className="mt-2 px-5 py-2 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white rounded-full shadow-md transition transform hover:scale-105"
            >
              + Add Module
            </button>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-full font-medium transition transform hover:scale-105 shadow-lg ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              }`}
            >
              {isSubmitting ? "Creating..." : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
