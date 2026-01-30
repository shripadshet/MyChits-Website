import React, { useState } from "react";

export default function FAQs() {
  const faqs = [
    {
      question: "What is a chit fund?",
      answer:
        "A chit fund is a savings and borrowing scheme where a group of members contribute a fixed amount monthly and receive the chit value through auction or draw."
    },
    {
      question: "Is MY CHITS a registered company?",
      answer:
        "Yes, MY CHITS is a legally registered chit fund company and operates as per the Chit Funds Act."
    },
    {
      question: "How do chit fund auctions work?",
      answer:
        "Each month, members can bid for the chit amount. The lowest bid wins, and the discount is distributed among members."
    },
    {
      question: "Can I join more than one chit plan?",
      answer:
        "Yes, members can participate in multiple chit plans based on eligibility and payment capacity."
    },
    {
      question: "How do I pay my monthly installments?",
      answer:
        "Installments can be paid digitally through our secure online payment system using UPI, net banking, or cards."
    },
    {
      question: "Is my money safe with MY CHITS?",
      answer:
        "Absolutely. We follow strict compliance, digital tracking, and secure payment processes to safeguard member funds."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 pt-24">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="uppercase text-3xl font-semibold text-blue-900">
            FAQs
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Find answers to the most common questions about MY CHITS,
            our plans, payments, and security.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 cursor-pointer"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              <div className="flex justify-between items-center">
                <h4 className="text-gray-800 font-medium text-lg">
                  {faq.question}
                </h4>
                <span className="text-orange-500 text-2xl font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="mt-4 text-gray-600 leading-7">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
