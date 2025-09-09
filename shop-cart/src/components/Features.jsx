import React from "react";
import { boxItems } from "../constants";

const Features = () => {
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 p-6">
        {boxItems.map((item, index) => (
          <div
            className={`box p-4 border-none rounded shadow-md flex flex-col items-center ${item.bg} hover:shadow-gray-600 duration-100`}
            key={index}
          >
            <img
              className="w-32 h-32 object-contain"
              src={item.img}
              alt={item.name}
            />
            <p className="mt-2 font-semibold bg-gray-400 p-1 rounded">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Features;
