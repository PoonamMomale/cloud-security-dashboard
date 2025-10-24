import React from "react";
import { FaSearch } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-2 flex justify-between items-center">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500">
        <span className="cursor-pointer hover:text-gray-700">Home</span>
        <span className="mx-2">›</span>
        <span className="font-semibold text-gray-800">Dashboard V2</span>
      </nav>

      {/* Search Bar */}
      <div className="relative w-64">
        <FaSearch className="absolute left-3 top-2.5 text-gray-400 text-sm" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full border border-gray-300 rounded-md pl-9 pr-3 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </header>
  );
}
    