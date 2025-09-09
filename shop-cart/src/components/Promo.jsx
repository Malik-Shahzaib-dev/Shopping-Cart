import React from "react";
import { comings } from "../constants";

const Promo = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-around gap-5 p-6 mt-8">
        <div className="flex flex-col md:flex-row justify-around gap-5 p-6 mt-8">
          {comings.map((item, index) => (
            <div
              className="w-150 h-75"
              key={index}
              style={{
                backgroundImage: `url(${item.bg})`,
                backgroundSize: "cover",
              }}
            >
              <div className="p-20 text-white">
                <p className="text-xl font-medium ">{item.content}</p>
                <h2 className="text-2xl font-medium">{item.title}</h2>
                <p>{item.desc}</p>
                <button className="border-1 border-white hover:bg-green-800 p-2 rounded duration-150">
                  {item.btn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Promo;
