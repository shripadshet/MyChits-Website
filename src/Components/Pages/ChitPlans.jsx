import React from "react";

export default function ChitPlans() {
  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 pt-24">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Content Section */}
          <div className="md:w-[55%] w-full">
            <h1 className="uppercase text-3xl font-semibold mb-4 text-blue-900">
              Chit Plans
            </h1>

            <h3 className="mt-5 text-gray-700 text-lg font-medium">
              Flexible Chit Fund Plans Designed for You
            </h3>

            <p className="mt-5 text-gray-600 leading-7">
              MY CHITS offers a wide range of chit fund plans to suit
              different financial goals. Whether you're saving for the
              future or need funds for immediate requirements, our plans
              are transparent, reliable, and easy to manage.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              Choose from various chit values and durations that fit your
              monthly budget. Enjoy timely payouts, competitive auctions,
              and complete digital convenience.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              All our chit plans are fully compliant and managed by
              experienced professionals, ensuring security and peace of
              mind for every member.
            </p>

            {/* Button */}
            <div className="mt-6">
              <a
                href="#"
                className="inline-block bg-orange-400 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
              >
                View Plans
              </a>
            </div>

            {/* Extra Info */}
            <div className="mt-6 text-gray-600">
              <p>
                Not sure which plan is right for you? Our team can help
                you choose the perfect chit plan.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="md:w-[40%] w-full">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43"
              alt="Chit Plans"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
