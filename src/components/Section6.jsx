import React from "react";

function Section6() {
  return (
    <section className="py-20 bg-gray-50">
      {/* ---------- Heading ---------- */}
      <div className="text-center mb-10 px-6">
        <h1 className="text-4xl font-bold font-serif text-gray-900">
          Share Your Feedback
        </h1>
        <p className="text-lg text-gray-600 mt-3">
          We value your thoughts — help us improve our platform!
        </p>
      </div>

      {/* ---------- Feedback Form ---------- */}
      <div className="flex flex-col items-center gap-8">
        <textarea
          className="w-[85%] sm:w-[70%] md:w-[50%] h-[40vh] p-5 rounded-2xl bg-white shadow-md border border-gray-300 focus:outline-none focus:ring-4 focus:ring-violet-300 text-gray-800 text-lg resize-none transition-all duration-300"
          placeholder="Add your feedback here..."
          required
        ></textarea>

        <button className="bg-violet-700 hover:bg-violet-500 w-64 h-12 rounded-2xl text-white text-lg font-semibold shadow-md transition-transform transform hover:scale-105">
          Submit Feedback
        </button>
      </div>
    </section>
  );
}

export default Section6;
