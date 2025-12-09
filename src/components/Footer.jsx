import React from "react";

function Footer() {
  return (
    <footer className="bg-violet-200 w-full py-10 mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 px-6 sm:px-10">
        {/* ---------- Logo & Description ---------- */}
        <div className="flex flex-col items-start gap-4">
          <img
            className="w-12 h-12 rounded-full object-cover"
            src="./src/images/education logo with white background.png"
            alt="Company Logo"
          />
          <p className="font-semibold text-gray-800">
            Embrace the future of innovation and technology <br />
            with our cutting-edge business solutions.
          </p>
        </div>

        {/* ---------- Company Links ---------- */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gray-900">Company</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="hover:text-violet-600 cursor-pointer">Our Plan</li>
            <li className="hover:text-violet-600 cursor-pointer">Become a Member</li>
            <li className="hover:text-violet-600 cursor-pointer">Our Programs</li>
          </ul>
        </div>

        {/* ---------- Quick Links ---------- */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gray-900">Quick Links</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="hover:text-violet-600 cursor-pointer">About Us</li>
            <li className="hover:text-violet-600 cursor-pointer">Contact Us</li>
            <li className="hover:text-violet-600 cursor-pointer">Support Us</li>
          </ul>
        </div>
      </div>

      {/* ---------- Bottom Line ---------- */}
      <div className="text-center mt-10 border-t border-gray-300 pt-4 text-gray-700 text-sm">
        © {new Date().getFullYear()} EduTech. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
