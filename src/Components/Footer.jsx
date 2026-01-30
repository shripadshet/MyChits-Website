import React from "react";

const Footer = () => {
  return (
 <footer className="bg-[#1a0d0d] text-gray-300 pt-14">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

    {/* <!-- Company Info --> */}
    <div>
      <div className="flex items-center gap-3 mb-4">
        <img src="src\assets\logo11.png" alt="Jayapriya Logo" className="h-14"/>
      </div>

      <p className="text-sm leading-6">
        <span className="font-semibold text-white">MY CHIT FUNDS (P) Ltd.</span>
        is one of the largest & fastest growing chit company in Karnataka.
        It has a network of 2 branches spread across  Karnataka.
        All the branches have been computerized and offer personalized services
        through online network.
      </p>

      {/* <!-- Social Icons --> */}
      <div className="flex gap-4 mt-5">
        <a href="#" className="hover:text-white"><i className="fab fa-facebook-f"></i></a>
        <a href="#" className="hover:text-white"><i className="fab fa-twitter"></i></a>
        <a href="#" className="hover:text-white"><i className="fab fa-instagram"></i></a>
        <a href="#" className="hover:text-white"><i className="fab fa-linkedin-in"></i></a>
        <a href="#" className="hover:text-white"><i className="fab fa-youtube"></i></a>
      </div>
    </div>

    {/* <!-- Quick Links --> */}
    <div>
      <h3 className="text-white font-semibold mb-4 relative after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[2px] after:bg-red-600">
        QUICK LINKS
      </h3>
      <ul className="space-y-2 mt-6 text-sm">
        <li><a href="#" className="hover:text-white">Chit Law</a></li>
        <li><a href="#" className="hover:text-white">Certificate of Incorporation</a></li>
        <li><a href="#" className="hover:text-white">Complaints</a></li>
        <li><a href="#" className="hover:text-white">Contact</a></li>
        <li><a href="#" className="hover:text-white">Privacy & Policy</a></li>
        <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
        <li><a href="#" className="hover:text-white">Cancellation Policy</a></li>
        <li><a href="#" className="hover:text-white">Refund Policy</a></li>
        <li><a href="#" className="hover:text-white">Disclaimer</a></li>
      </ul>
    </div>

    {/* <!-- Contact Info --> */}
    <div>
      <h3 className="text-white font-semibold mb-4 relative after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[2px] after:bg-red-600">
        CONTACT INFO
      </h3>

      <ul className="space-y-4 mt-6 text-sm">
        <li>
         11/36-25, Third Floor, 2nd Main,<br/>
          Kathriguppe Main Road<br/>
          Banashankari 3rd Stage <br/>
          Bengaluru – 560085<br/>
          Karnataka
        </li>
        <li>📞 +91 8746811944 </li>
        <li>✉️ info.mychits@gmail.com</li>
        <li>
          🕘 Monday – Saturday<br/>
          9:30 AM – 6:00 PM
        </li>
        <li className="flex items-center gap-2">
          Visitors:
          <span className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold">
            243561
          </span>
        </li>
      </ul>
    </div>
  </div>

  {/* <!-- Bottom Bar --> */}
  <div className="border-t border-gray-700 mt-12 py-4 text-center text-sm">
    © Copyright 2026
    <span className="text-red-600 font-semibold"> MY CHIT FUNDS (P) Ltd. </span>
    All Rights Reserved
  </div>
</footer>
  );
};

export default Footer;
