import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react"; // hamburger & close icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 to-yellow-400">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* White navbar container */}
        <div className="bg-white rounded-xl shadow-md px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center">
              <img
                className="h-12"
                src="/src/assets/logo11.png"
                alt="MyChits Logo"
              />
            </Link>
            <div>
              <p className="text-sm font-semibold text-gray-800">ಚಿಟ್ಸ್</p>
              <p className="text-xs text-gray-600">My Chits Chits</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <Link to="/about" className="hover:text-green-700">About Us</Link>
            <Link to="/pay-installments" className="hover:text-green-700">Pay Installments</Link>
            <Link to="/chit-plans" className="hover:text-green-700">Chit Plans</Link>
            <Link to="/faq" className="hover:text-green-700">FAQs</Link>
            <Link to="/media" className="hover:text-green-700">Media</Link>
            <Link to="/contact" className="hover:text-orange-500">Contact Us</Link>
            <Link to="/login" className="hover:text-orange-500">Login</Link>
          </ul>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 hover:text-green-700 focus:outline-none"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-2 bg-white rounded-xl shadow-lg px-6 py-4 flex flex-col gap-3">
            <Link to="/about" className="hover:text-green-700">About Us</Link>
            <Link to="/pay-installments" className="hover:text-green-700">Pay Installments</Link>
            <Link to="/chit-plans" className="hover:text-green-700">Chit Plans</Link>
            <Link to="/faq" className="hover:text-green-700">FAQs</Link>
            <Link to="/media" className="hover:text-green-700">Media</Link>
            <Link to="/contact" className="hover:text-orange-500">Contact Us</Link>
            <Link to="/login" className="hover:text-orange-500">Login</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
