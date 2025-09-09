import React from "react";
import Hero from "../components/Hero";
import Workers from "../components/workers";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Features from "../components/Features";
import Products from "../components/Products";
import Explore from "../components/Explore";
import Arrivals from "../components/Arrivals";
import Ourstory from "../components/Ourstory";
import Promo from "../components/Promo";

const Home = () => {
  return (
    <>
      <div className="abosolute">
        <Header />
        {/* {Hero} */}
        <Hero />
        {/* Box Items Grid */}
        <Features />
        {/* Featured Products */}
        <Products />
        {/* Explore Banner */}
        <Explore />
        {/* New Arrivals */}
        <Arrivals />
        {/* Bottom Promo Sections */}
        <Promo />
        {/* {OurStory} */}
        <Ourstory />
        {/* {Workers} */}
        <Workers />
      </div>
      {/* Footer */}
      <Footer />
    </>
  );
};
export default Home;
