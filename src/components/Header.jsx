import React from "react";

function Header() {
  return (
    <header className="w-full bg-violet-200 shadow-xl">
      <nav className="max-w-7xl mx-auto h-[12vh] flex justify-between items-center px-6 sm:px-12">
        {/* ---------- Logo ---------- */}
        <div className="flex items-center">
          <img
            className="w-14 h-14 rounded-full object-cover"
            src="./src/images/education logo with white background.png"
            alt="EduTech Logo"
          />
        </div>

        {/* ---------- Navigation Links ---------- */}
        <ul className="hidden md:flex flex-row space-x-10 font-semibold text-lg text-gray-800">
          <li>
            <a
              href="#home"
              className="hover:text-violet-800 transition-colors duration-200"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-violet-800 transition-colors duration-200"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#courses"
              className="hover:text-violet-800 transition-colors duration-200"
            >
              Courses
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-violet-800 transition-colors duration-200"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#feedback"
              className="hover:text-violet-800 transition-colors duration-200"
            >
              Feedbacks
            </a>
          </li>
        </ul>

        {/* ---------- Mobile Menu Icon (Optional for small screens) ---------- */}
        <div className="md:hidden">
          <button className="p-2 text-gray-700 hover:text-violet-800">
            ☰
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
