import React from "react";

const Home = () => {
    const chitPlans = [
  {
    id: 1,
    label: "2L",
    title: "2 Lakh Chit Plan",
    months: "12 months",
    invest: "₹16,667",
    earn: "₹3,333",
    highlight: false,
    color: "orange",
  },
  {
    id: 2,
    label: "3L",
    title: "3 Lakh Chit Plan",
    months: "25 months",
    invest: "₹12,000",
    earn: "₹3,000",
    highlight: false,
    color: "orange",
  },
  {
    id: 3,
    label: "5L",
    title: "5 Lakh Chit Plan",
    months: "40 months",
    invest: "₹12,500",
    earn: "₹4,375",
    highlight: true,
    color: "orange",
  },
  {
    id: 4,
    label: "10L",
    title: "10 Lakh Chit Plan",
    months: "30 months",
    invest: "₹33,333",
    earn: "₹8,333",
    highlight: false,
    color: "gray",
  },
  {
    id: 5,
    label: "15L",
    title: "15 Lakh Chit Plan",
    months: "40 months",
    invest: "₹37,500",
    earn: "₹13,125",
    highlight: false,
    color: "gray",
  },
  {
    id: 6,
    label: "25L",
    title: "25 Lakh Chit Plan",
    months: "40 months",
    invest: "₹62,500",
    earn: "₹21,875",
    highlight: false,
    color: "yellow",
  },
  {
    id: 7,
    label: "50L",
    title: "50 Lakh Chit Plan",
    months: "25 months",
    invest: "₹2,00,000",
    earn: "₹50,000",
    highlight: false,
    color: "yellow",
  },
  {
    id: 8,
    label: "1CR",
    title: "1 Crore Chit Plan",
    months: "40 months",
    invest: "₹2,50,000",
    earn: "₹87,500",
    highlight: false,
    color: "yellow",
  },
];

  return (
 <section className="bg-gray-50 py-14">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
        Our Chit Plans are Simple, Transparent and Trustworthy
      </h2>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
        {chitPlans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white rounded-xl p-6 text-center shadow-lg   hover:bg-border-2 border-orange-500 transition duration-500 hover:scale-110
              ${
                plan.highlight
                  ? "border-2 border-orange-500"
                  : "hover:shadow-xl"
              }`}
          >
            {/* Circle */}
            <div
              className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-3xl font-bold
                ${
                  plan.color === "orange"
                    ? "bg-orange-100 text-orange-600"
                    : plan.color === "yellow"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-gray-200 text-gray-600"
                }`}
            >
              {plan.label}
            </div>

            <h3 className="font-semibold">
              {plan.title}
              <span className="text-sm text-gray-500">
                {" "}
                / {plan.months}
              </span>
            </h3>

            <p className="text-sm text-gray-600 mt-2">
              Invest {plan.invest} / Earn up to {plan.earn}
              <br />
              dividend / month
            </p>

            <button className="mt-5 border border-orange-500 text-orange-500 px-6 py-2 rounded-full hover:bg-orange-500 hover:text-white transition">
              View Details →
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Buttons */}
      <div className="flex justify-center gap-4 mt-14">
        <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition">
          Personalize your chit plan →
        </button>
        <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition">
          Find all scheme →
        </button>
      </div>
    </section>

  );
};

export default Home;
