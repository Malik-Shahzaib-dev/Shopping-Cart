import  Home  from "../pages/Home";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import  About  from "../pages/About";
import Details from "../pages/details";
import Contact from "../pages/Contact";
import Shop from "../pages/Shop";


export default function Menuroutes() {
  return (
    <Router>
      <Routes>
        {/*  */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/details" element={< Details/>} />
        <Route path="/contact" element={< Contact/>} />
        <Route path="/shop" element={< Shop/>} />

        
      </Routes>
    </Router>
  );
}

