import React from "react";
import { arrivalItems } from "../constants";
import { useNavigate } from "react-router-dom";
const Arrivals = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="mt-12">
        <h2 className="text-3xl font-medium text-center">New Arrivals</h2>
        <p className="text-xl font-medium text-center">
          Summer Collection New Modern Design
        </p>
        <div className="flex justify-center mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 p-6">
            {arrivalItems.map((item, index) => (
              <div
                key={index}
                className="rounded shadow-lg hover:shadow-gray-600 duration-200 cursor-pointer transform hover:scale-105 transition-all"
                onClick={() => navigate("/details", { state: { item } })}
              >
                <div>
                  <img
                    className="w-72 h-60 object-cover rounded-t"
                    src={item.img}
                    alt={item.name}
                  />
                </div>
                <div className="p-4">
                  <p className="text-gray-500">{item.comp}</p>
                  <h3 className="text-xl">{item.name}</h3>
                  <h4 className="font-bold">{item.price}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Arrivals;
