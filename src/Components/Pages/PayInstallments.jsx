import React from "react";

export default function PayInstallments() {
  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 pt-24">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Content Section */}
          <div className="md:w-[55%] w-full">
            <h1 className="uppercase text-3xl font-semibold mb-4 text-blue-900">
              Pay Installments
            </h1>

            <h3 className="mt-5 text-gray-700 text-lg font-medium">
              Easy & Secure Chit Installment Payments
            </h3>

            <p className="mt-5 text-gray-600 leading-7">
              MY CHITS makes paying your monthly chit installments simple,
              fast, and completely digital. No queues, no paperwork—just
              hassle-free payments from anywhere, anytime.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              Track your payment history, receive instant confirmations,
              and stay updated on upcoming installments through our
              secure online platform.
            </p>

            <p className="mt-4 text-gray-600 leading-7">
              Our payment system is designed with bank-grade security to
              ensure your transactions are always safe and reliable.
            </p>

            {/* Button */}
            <div className="mt-6">
              <a
                href="#"
                className="inline-block bg-orange-400 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
              >
                Pay Now
              </a>
            </div>

            {/* Support / Info */}
            <div className="mt-6 text-gray-600">
              <p>
                Need help with your payment? Our support team is always
                ready to assist you.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="md:w-[40%] w-full">
            <img
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
              alt="Pay Installments"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
