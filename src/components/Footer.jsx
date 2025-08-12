import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm">&copy; {new Date().getFullYear()} Sagar. All rights reserved.</p>

        <nav className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="#"
            className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
