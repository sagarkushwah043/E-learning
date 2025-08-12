import React from "react";

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 px-6 text-center overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-pink-300 to-pink-500 bg-clip-text text-transparent">
          Find the Best Courses for You
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-100 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
          Unlock your potential with curated courses from top instructors.
          Learn anytime, anywhere — and start your journey today.
        </p>

        {/* Search Form */}
        <form className="flex items-center bg-white/30 dark:bg-gray-800/40 backdrop-blur-md rounded-full shadow-lg overflow-hidden max-w-2xl mx-auto border border-white/20 dark:border-gray-700">
          <input
            type="text"
            placeholder="Search for courses..."
            className="flex-grow bg-transparent border-0 focus:ring-0 px-6 py-4 text-gray-900 dark:text-gray-100 placeholder-gray-600 dark:placeholder-gray-400 outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 py-4 font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Explore
          </button>
        </form>
      </div>
    </div>
  );
};

export default HeroSection;
