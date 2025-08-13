import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Hero from "./components/Hero";
import Features from "./components/Features";
import Reviews from "./components/Reviews";
import Pricing from "./components/Pricing";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import CurvedLoop from "./components/CurvedLoop/CurvedLoop";
import LandingPage from "./components/LandingPage/LandingPage";
export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/mainPage"
          element={
            <>
              <Hero />
              <Features />
              <Reviews />
              <Pricing />
              <Footer />
            </>
          }
        />
        <Route
          path="/blog"
          element={
            <>
              <Blog />
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
}
