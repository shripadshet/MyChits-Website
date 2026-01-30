import React from "react";

export default function About() {
  return (
    <section className="w-full  bg-gray-100">

      <div className="max-w-6xl mx-auto px-6 pt-24">

        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Content Section */}
          <div className="md:w-[55%] w-full">
            <h1 className="uppercase text-3xl font-semibold mb-4 text-blue-900">
              About Us
            </h1>

            <h3 className="mt-5 text-gray-700 text-lg font-medium">
              MY CHITS Is India's 100% Digital Chit Fund Firm
            </h3>

            <p className="mt-5 text-gray-600 leading-7">
              We are a registered chit fund company - helping people from all walks of life. We understand the necessity of financial independence and thus connect them with necessary funds when they require it.
            </p>
{/* 
            <p className="mt-4 text-gray-600 leading-7">
              Our chit plans are designed to support both savings and borrowing
              needs. Whether you are planning for business expansion, education,
              marriage, or personal commitments, our schemes offer flexibility,
              timely payouts, and assured security.
            </p> */}

            <p className="mt-4 text-gray-600 leading-7">
              Join our fast-growing team that's disrupting the traditional chit fund segment and offering exciting new opportunities to retail investors in India.
            </p>

            {/* Button */}
            <div className="mt-6">
              <a
                href="#"
                className="inline-block bg-orange-400 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
              >
                Invest Now
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6 text-xl text-gray-600">
              <a href="#" className="hover:text-blue-600">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-sky-500">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-pink-600">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Image Section */}
          <div className="md:w-[40%] w-full">
            <img
              src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc"
              alt="Chit Fund Office"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
