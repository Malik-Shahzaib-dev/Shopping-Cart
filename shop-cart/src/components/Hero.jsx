import React from 'react'

const Hero = () => {
  return (
    <>
    <div className="bg-gray-300 min-h-[100vh] ">
          <div className="p-20 flex justify-between items-center  ">
            <div className="mt-8">
              <h4 className="text-xl font-bold">Trade-in-offer</h4>
              <h2 className="text-3xl font-bold">Super value deals</h2>
              <h1 className="text-green-500 text-3xl font-bold">
                On all products
              </h1>
              <p className="text-2xl font-bold">
                Save more with coupons & up to 70% off!
              </p>
              <button className="text-2xl font-bold bg-[url('./button.png')] bg-cover bg-center px-8 py-3">
                Shop Now
              </button>
            </div>
            <div className="">
              <img
                className="w-full max-w-[800px] xl:w-1/2 xl:absolute bottom-20 right-20 object-contain"
                src="/hero4-removebg-preview.png"
                alt="heroimg"
              />
            </div>
          </div>
        </div>
    </>
  )
}

export default Hero