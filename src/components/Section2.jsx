import React from "react";

function Section2() {
  return (
    <section className="py-16 bg-gray-50">
      {/* ---------- Heading ---------- */}
      <div className="text-center space-y-4 px-4">
        <h1 className="text-4xl font-bold text-gray-900">Our Free Courses</h1>
        <h2 className="text-xl sm:text-2xl text-gray-600">
          The Top Trending Free Courses with Free Certifications
        </h2>
      </div>

      {/* ---------- Courses Box ---------- */}
      <div className="flex flex-wrap justify-center items-center gap-8 mt-12 mx-auto max-w-6xl bg-violet-700 py-10 px-6 rounded-3xl shadow-lg">
        {/* Course Card 1 */}
        <div className="flex flex-col items-center gap-2 text-center text-white">
          <h3 className="text-lg font-semibold">AI Development</h3>
          <p className="text-sm text-gray-200">Master AI Development</p>
        </div>

        {/* Course Card 2 */}
        <div className="flex flex-col items-center gap-2 text-center text-white">
          <h3 className="text-lg font-semibold">Software Development</h3>
          <p className="text-sm text-gray-200">Master Software Development</p>
        </div>

        {/* Course Card 3 */}
        <div className="flex flex-col items-center gap-2 text-center text-white">
          <h3 className="text-lg font-semibold">Digital Marketing</h3>
          <p className="text-sm text-gray-200">Master Digital Marketing</p>
        </div>

        {/* Course Card 4 */}
        <div className="flex flex-col items-center gap-2 text-center text-white">
          <h3 className="text-lg font-semibold">Ethical Hacking</h3>
          <p className="text-sm text-gray-200">Master Ethical Hacking</p>
        </div>
      </div>
    </section>
  );
}

export default Section2;
