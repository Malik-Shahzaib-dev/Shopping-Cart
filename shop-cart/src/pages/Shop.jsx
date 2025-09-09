import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { sections } from "../constants";

const Shop = () => {
  const [isHovered, setIsHovered] = useState(false);

  const [expandedSection, setExpandedSection] = useState("Subscriptions");

  const toggleSection = (title) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div className="mb-8 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sell your own products,
              <br />
              <span className="text-purple-600">or find products to sell</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Whether you're launching your first product or scaling an existing
              business, we provide the tools you need to succeed.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative w-full md:w-96 h-80 bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-white bg-opacity-20"></div>
            <div className="relative p-6 h-full flex flex-col justify-center">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">S</span>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-gray-900">
                      The Complete Face Treatment Trio
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center mb-2">
                      <input
                        type="radio"
                        id="monthly"
                        name="subscription"
                        defaultChecked
                        className="mr-2"
                      />
                      <label
                        htmlFor="monthly"
                        className="font-medium text-gray-700"
                      >
                        MONTHLY SUBSCRIPTION
                      </label>
                    </div>
                    <div className="text-sm text-gray-500">$32.25 Monthly</div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center mb-2">
                      <input
                        type="radio"
                        id="one-time"
                        name="subscription"
                        className="mr-2"
                      />
                      <label
                        htmlFor="one-time"
                        className="font-medium text-gray-700"
                      >
                        ONE-TIME PURCHASE
                      </label>
                    </div>
                    <div className="text-sm text-gray-500">$45.00</div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-lg transition-colors">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="space-y-4">
            {sections.map((section, index) => (
              <div
                key={index}
                className="border-b border-gray-200 last:border-b-0"
              >
                <div
                  className="flex items-center justify-between cursor-pointer p-4 hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(section.title)}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">{section.icon}</span>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {section.title}
                    </h3>
                  </div>
                  <span
                    className={`transition-transform ${
                      expandedSection === section.title ? "rotate-180" : ""
                    }`}
                  >
                    {expandedSection === section.title ? "−" : "+"}
                  </span>
                </div>

                {expandedSection === section.title && (
                  <div className="p-4 pt-0 pb-4 bg-gray-50 rounded-b-lg">
                    <p className="text-gray-600">{section.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <button
            className="bg-black text-white font-bold mx-7 py-3 px-8 rounded-full relative hover:bg-gray-800 transition-colors shadow-lg flex"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Start Selling
            <span
              className={`
            absolute right-4 top-1/2 transform -translate-y-1/2 
            transition-all duration-300 ease-in-out
            ${
              isHovered
                ? "translate-x-2 opacity-100"
                : "translate-x-0 opacity-0"
            }
          `}
            >
              <ChevronRight size={24} className="text-white" />
            </span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Shop;
