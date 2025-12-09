import React from "react";

function Section4() {
  return (
    <section className="py-20 bg-gray-50">
      {/* ---------- Heading ---------- */}
      <div className="flex flex-col items-center text-center space-y-4 mb-16 px-6">
        <h1 className="text-4xl font-extrabold font-serif text-gray-900">
          Premium Pricing Plans
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl">
          Unlock elite tech services with our premium pricing plans and stay
          ahead of the competition.
        </p>
      </div>

      {/* ---------- Pricing Cards ---------- */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 px-6">
        {/* ----------- Plan 1 ----------- */}
        <div className="bg-white w-full md:w-[25%] h-auto rounded-xl shadow-md hover:shadow-2xl transition duration-300 flex flex-col items-center py-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Regular Member
          </h2>
          <p className="text-xl text-gray-600 mb-4">$0 / month</p>
          <hr className="w-3/4 border-gray-400" />

          <ul className="text-left mt-8 space-y-3 text-gray-700">
            <li>✅ Unlimited Course Access</li>
            <li>✅ Customer Support</li>
            <li>✅ Personal Mentor</li>
            <li>✅ Standard Options</li>
            <li>✅ 5 Classes per Week</li>
          </ul>

          <button className="mt-8 bg-violet-700 hover:bg-violet-500 w-72 h-12 text-lg text-white font-semibold rounded-xl transition-transform transform hover:scale-105">
            Join
          </button>
        </div>

        {/* ----------- Plan 2 (Highlighted) ----------- */}
        <div className="bg-violet-700 w-full md:w-[25%] h-auto rounded-xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col items-center py-10 text-white scale-105">
          <h2 className="text-2xl font-semibold mb-2">Pro Member</h2>
          <p className="text-xl mb-4">$29 / month</p>
          <hr className="w-3/4 border-white" />

          <ul className="text-left mt-8 space-y-3">
            <li>✅ Unlimited Course Access</li>
            <li>✅ 24/7 Customer Support</li>
            <li>✅ Dedicated Mentor</li>
            <li>✅ Premium Tools</li>
            <li>✅ 10 Classes per Week</li>
          </ul>

          <button className="mt-8 bg-white text-violet-700 hover:bg-violet-600 hover:text-white w-72 h-12 text-lg font-semibold rounded-xl transition-transform transform hover:scale-105">
            Join
          </button>
        </div>

        {/* ----------- Plan 3 ----------- */}
        <div className="bg-white w-full md:w-[25%] h-auto rounded-xl shadow-md hover:shadow-2xl transition duration-300 flex flex-col items-center py-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Premium Member
          </h2>
          <p className="text-xl text-gray-600 mb-4">$49 / month</p>
          <hr className="w-3/4 border-gray-400" />

          <ul className="text-left mt-8 space-y-3 text-gray-700">
            <li>✅ Unlimited Course Access</li>
            <li>✅ Lifetime Support</li>
            <li>✅ 1-on-1 Mentorship</li>
            <li>✅ Advanced Resources</li>
            <li>✅ Unlimited Classes</li>
          </ul>

          <button className="mt-8 bg-violet-700 hover:bg-violet-500 w-72 h-12 text-lg text-white font-semibold rounded-xl transition-transform transform hover:scale-105">
            Join
          </button>
        </div>
      </div>
    </section>
  );
}

export default Section4;
