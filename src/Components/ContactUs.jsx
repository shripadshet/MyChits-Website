import React from "react";

const ContactUs = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Left: Contact Info */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Contact Us
          </h2>

          <p className="text-gray-600 mb-6">
            Feel free to reach out to us for any queries or assistance. We’re
            happy to help!
          </p>

          <div className="space-y-4 text-gray-700">
            <div>
              <p className="font-semibold">Registered Office</p>
              <p className="text-sm leading-relaxed">
                11/36-25, Third Floor, 2nd Main, Kathriguppe Main Road,
                Banashankari Stage 3, Bengaluru, Karnataka - 560085
              </p>
            </div>

            <p>
              📞 <span className="font-medium">+91 94839 00777</span>
            </p>

            <p>
              ✉️ <span className="font-medium">info.mychits@gmail.com</span>
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h3 className="text-2xl font-semibold text-blue-900 mb-6">
            Send us a Message
          </h3>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <input
              type="text"
              placeholder="Phone"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <textarea
              rows="4"
              placeholder="Message"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>

            <div className="flex items-start gap-3 text-sm text-gray-600">
              <input type="checkbox" className="mt-1" />
              <p>
                I agree and authorise to call / send SMS / RCS / Promotional /
                Informational messages. This will override the registry with
                DNC/NDNC.*
              </p>
            </div>

            <p className="text-xs text-gray-500">
              * By checking this box, you consent to receive messages even if
              your number is registered in the Do Not Call / Do Not Disturb
              registry.
            </p>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
