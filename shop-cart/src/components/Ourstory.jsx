import React from "react";
import CountUp from "react-countup";
import { stats } from "../constants";

const Ourstory = () => {
  return (
    <>
      <div className="bg-white p-8 rounded-lg shadow-md max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="relative">
              {/* Vertical Divider Line (except first item) */}
              {index > 0 && (
                <div className="absolute -left-4 md:left-0 top-0 bottom-0 w-px bg-indigo-500"></div>
              )}

              {/* OurStory */}
              <div className="pl-4 md:pl-6">
                <h2 className="text-4xl font-bold text-indigo-600 mb-2">
                  <CountUp
                    end={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                    separator=","
                  />
                </h2>
                <p className="text-gray-700 mb-2 whitespace-pre-line">
                  {stat.label}
                </p>
                <a
                  href={stat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-indigo-600 hover:underline"
                >
                  {stat.linkText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Ourstory;
