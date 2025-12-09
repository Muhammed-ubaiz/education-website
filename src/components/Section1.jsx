import React from "react";

function Section1() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-16 min-h-[80vh]">
      {/* ---------- Left Text Content ---------- */}
      <div className="flex flex-col space-y-6 md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
          Learn Everything For Free <br />!!!
        </h1>

        <h2 className="text-blue-500 text-lg sm:text-xl font-medium">
          Master trending technologies with <span className="font-semibold">TECH IN</span> and sharpen your skills.
        </h2>

        {/* ---------- Buttons ---------- */}
        <div className="flex flex-wrap justify-center md:justify-start gap-5 pt-4">
          <button className="bg-violet-700 hover:bg-violet-500 w-40 h-12 text-lg font-semibold text-white rounded-xl shadow-md transition-transform transform hover:scale-105">
            Get Started
          </button>
          <button className="bg-violet-700 hover:bg-violet-500 w-40 h-12 text-lg font-semibold text-white rounded-xl shadow-md transition-transform transform hover:scale-105">
            Watch Now
          </button>
        </div>
      </div>

      {/* ---------- Right Image Section ---------- */}
      <div className="flex justify-center items-center md:w-1/2 mt-10 md:mt-0">
        <img
          className="w-[80%] max-w-md border-4 border-violet-700 rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
          src="./src/images/education image with violet theme.png"
          alt="Education Illustration"
        />
      </div>
    </section>
  );
}

export default Section1;
