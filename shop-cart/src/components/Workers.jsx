import { useState, React, useEffect } from "react";
import { motion } from "framer-motion";
import { images } from "../constants";
import { images1 } from "../constants";
const Workers = () => {
  const repeatedImages = [...images, ...images, ...images, ...images]; // 3x for smoother loop
  const [isHovered, setIsHovered] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % images1.length),
      3000
    );
    return () => clearInterval(interval);
  }, [images1.length]);

  return (
    <>
      <div className="overflow-hidden  mt-4 bg-transparent">
        <motion.div
          className="flex gap-6"
          animate={{
            x: isHovered ? 0 : ["0%", `-${(images.length * 100) / 2}%`], // Scroll to left
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: isHovered ? 0 : 50, // Speed: lower = faster
              ease: "linear",
            },
          }}
          style={{ width: `${repeatedImages.length * (150 / 5)}px` }} // Approx width per img
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {repeatedImages.map((src, index) => (
            <motion.img
              key={index}
              src={src}
              alt={`Avatar ${index}`}
              className="w-25 h-25 rounded-full flex-shrink-0 object-cover"
              style={{
                minWidth: "4rem",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* {workers frame} */}

      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-900 rounded-3xl overflow-hidden shadow-2xl">
            {/* Decorative shapes */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600 rounded-full translate-x-1/2 translate-y-1/2"></div>
              <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-purple-400 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="relative flex items-center p-8 md:p-12 lg:p-16">
              <div className="flex-1 pr-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  Sell with
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">
                    WooCommerce
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                  Sell and scale your way, with a WooCommerce store as unique as
                  you!
                </p>
                <button className="bg-white text-purple-700 hover:bg-purple-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Create your dream store
                </button>
              </div>

              <div className="flex-1 relative">
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="relative">
                    <div className="   flex items-center justify-center ">
                      <motion.img
                        key={currentIndex}
                        src={images1[currentIndex]}
                        alt={`Image ${currentIndex}`}
                        className="w-100 h-90 rounded object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  <div className="text-center mt-4">
                    <p className="text-white/70 text-xs">
                      Explore the World of Pedigree Pups at Puplaza
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Workers;
