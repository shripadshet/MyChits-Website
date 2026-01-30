import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";


const Navbar = () => {
      const [loginOpen, setLoginOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 to-yellow-400 py-6">
      <div className="max-w-7xl mx-auto px-4">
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
              <p className="text-sm font-semibold text-gray-800">
                 ಚಿಟ್ಸ್
              </p>
              <p className="text-xs text-gray-600">
                My Chits Chits
              </p>
            </div>
          </div>

          {/* Menu */}
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
           <Link to="/about" className="hover:text-green-700">
                About Us
              </Link>

              <Link to="/pay-installments" className="hover:text-green-700">
                Pay Installments
              </Link>

              <Link to="/chit-plans" className="hover:text-green-700">
                Chit Plans
              </Link>


              <Link to="/faq" className="hover:text-green-700">
                FAQs
              </Link>

                <Link to="/media" className="hover:text-green-700">
                Media
              </Link>

            {/* <div className="relative group">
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
              </div> */}

            <li className="cursor-pointer hover:text-orange-500">
             <Link to="/faq" >FAQ</Link>
            </li>

            <li className="flex items-center gap-1 cursor-pointer hover:text-orange-500">
             <Link to="/contact" >Contact Us </Link>
            </li>
          </ul>
               {/* Login dropdown */}
              {/* <div className="relative">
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
              </div> */}

                 <li className="flex items-center gap-1 cursor-pointer hover:text-orange-500">
             <Link to="/login" >LogIn </Link>
            </li>
        </div>
      </div>
    </div>
  );
};

export default Navbar;