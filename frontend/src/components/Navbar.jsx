import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center relative">
      {/* App Name */}
      <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-yellow-400">
        QuiteBuddy
      </h1>

      {/* Desktop Buttons */}
      <div className="hidden md:flex space-x-4">
        <Link
          to="/home"
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md shadow-sm hover:shadow-lg hover:bg-gray-200 transition-all duration-200"
        >
          Home
        </Link>
        <Link
          to="/dashboard"
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md shadow-sm hover:shadow-lg hover:bg-gray-200 transition-all duration-200"
        >
          Dashboard
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg
          className="w-6 h-6 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={
              isMobileMenuOpen
                ? "M6 18L18 6M6 6l12 12" // X icon
                : "M4 6h16M4 12h16M4 18h16" // Hamburger icon
            }
          />
        </svg>
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white text-center md:hidden py-4 space-y-2 shadow-md">
          <Link
            to="/home"
            className=" w-32 mx-auto px-4 py-2 bg-gray-100  rounded-md    hover:shadow-lg hover:bg-gray-200 transition-all duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="block w-32 mx-auto px-4 py-2 bg-gray-100 text-gray-700 rounded-md shadow-sm hover:shadow-lg hover:bg-gray-200 transition-all duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
        </div>
      )}
    </nav>
  );
}
