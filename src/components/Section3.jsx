import React from "react";

function Section3() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        {/* ---------- Left Image ---------- */}
        <div className="flex justify-center w-full md:w-1/2">
          <img
            className="w-[85%] rounded-2xl shadow-lg"
            src="https://img.freepik.com/free-vector/flat-university-concept_23-2148171965.jpg?semt=ais_hybrid&w=740"
            alt="Tech Community Illustration"
          />
        </div>

        {/* ---------- Right Content ---------- */}
        <div className="flex flex-col justify-center items-start w-full md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900">
            Join Our Tech Community
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed">
            Unlock the power of technology and innovation by joining our vibrant and
            free WhatsApp tech community. Learn, grow, and collaborate with tech
            enthusiasts from around the world!
          </p>

          <button className="bg-violet-700 hover:bg-violet-500 transition duration-300 w-[60%] md:w-[40%] h-12 text-lg text-white rounded-xl shadow-md">
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Section3;
