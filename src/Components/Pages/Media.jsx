import React from "react";

export default function Media() {
  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 pt-24">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="uppercase text-3xl font-semibold text-blue-900">
            Media
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore the latest news, updates, announcements, and media
            coverage related to MY CHITS.
          </p>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Media Card 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c"
              alt="News Update"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                MY CHITS Launches New Digital Chit Plans
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-6">
                MY CHITS introduces innovative digital chit plans to
                simplify savings and borrowing for customers across India.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-orange-500 font-medium hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>

          {/* Media Card 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a"
              alt="Press Release"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                MY CHITS Achieves Major Membership Milestone
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-6">
                The company celebrates a significant growth milestone with
                thousands of active members nationwide.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-orange-500 font-medium hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>

          {/* Media Card 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f"
              alt="Announcement"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                MY CHITS Strengthens Customer Support Services
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-6">
                Enhanced support systems introduced to improve customer
                experience and faster query resolution.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-orange-500 font-medium hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
