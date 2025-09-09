import React from 'react'
import { icons } from "../constants"; // assuming it's in constants/index.js

const Footer = () => {
  return (
    <footer className="text-base leading-normal bg-gray-100 mt-10">
      <div className="p-8">
        <div className="mb-6">
          <img src="./logo.png" alt="Logo" className="h-12" />
        </div>
        <b>Contact</b>
        <div className="flex flex-col mt-2">
          <span>
            <b>Address:</b> 562 Wellington Road, Street 32, San Francisco
          </span>
          <span>
            <b>Phone:</b> +01 2222 365 / (+91) 01 2345 6789
          </span>
          <span>
            <b>Hours:</b> 10:00 - 18:00, Mon - Sat
          </span>
        </div>
        {}
      </div>
      <div className="flex">
        {icons.map((logo, index) => {
          let Sign = logo.icon;
          return (
            <Sign
              key={index}
              className="mr-4 cursor-pointer hover:text-green-600"
            />
          );
        })}
      </div>
    </footer>
  )
}

export default Footer