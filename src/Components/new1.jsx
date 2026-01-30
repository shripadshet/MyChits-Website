import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <header>
      {/* Top bar (not sticky) */}
      <div className="bg-green-700 text-white text-sm flex justify-between items-center px-4 py-2">
        <div className="flex items-center space-x-2">
          <span>Active members:</span>
          {[2, 2, 4, 4, 5, 9].map((num, idx) => (
            <div
              key={idx}
              className="bg-white text-green-700 font-bold rounded px-2 py-0.5"
            >
              {num}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Navbar */}
  <nav className=" bg-white shadow-md sticky top-0">
  <div className="max-w-7xl mx-auto px-4">
    <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                className="h-12"
                src="/src/assets/logo11.png"
                alt="MyChits Logo"
              />
            </Link>

            {/* Menu */}
            <div className="hidden md:flex space-x-6 items-center font-semibold text-gray-800">

              <Link to="/about" className="hover:text-green-700">
                About Us
              </Link>

              <Link to="/pay-installments" className="hover:text-green-700">
                Pay Installments
              </Link>

              <Link to="/chit-plans" className="hover:text-green-700">
                Chit Plans
              </Link>

              <Link to="/why-us" className="hover:text-green-700">
                Why Us
              </Link>

              <Link to="/faqs" className="hover:text-green-700">
                FAQs
              </Link>

              {/* Media dropdown */}
              <div className="relative group">
                <button className="flex items-center hover:text-green-700">
                  Media
                  <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20">
                    <path d="M5.25 7.5L10 12.25L14.75 7.5H5.25Z" />
                  </svg>
                </button>

                <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg rounded mt-2 py-2 w-40">
                  <Link to="/media/gallery" className="block px-4 py-2 hover:bg-gray-100">
                    Gallery
                  </Link>
                  <Link to="/media/videos" className="block px-4 py-2 hover:bg-gray-100">
                    Videos
                  </Link>
                  <Link to="/media/news" className="block px-4 py-2 hover:bg-gray-100">
                    News
                  </Link>
                </div>
              </div>

              <Link to="/careers" className="hover:text-green-700">
                Careers
              </Link>

              <Link to="/contact" className="hover:text-green-700">
                Contact Us
              </Link>

              {/* Login dropdown */}
              <div className="relative">
                <button
                  onClick={() => setLoginOpen(!loginOpen)}
                  className="flex items-center hover:text-green-700"
                >
                  Login
                  <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20">
                    <path d="M5.25 7.5L10 12.25L14.75 7.5H5.25Z" />
                  </svg>
                </button>

                {loginOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg rounded py-2">
                    <Link to="/login/user" className="block px-4 py-2 hover:bg-gray-100">
                      User Login
                    </Link>
                    <Link to="/login/admin" className="block px-4 py-2 hover:bg-gray-100">
                      Admin Login
                    </Link>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
