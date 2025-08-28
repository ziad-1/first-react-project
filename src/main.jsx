import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "./index.css";
import App from "./App.jsx";
import MainHeader from "./MainHeader.jsx";
import HeroSection from "./HeroSection.jsx";
import SectionTwo from "./SectionTwo.jsx";

createRoot(document.getElementById("root")).render(
  <div className="App">
    <MainHeader/>
    <HeroSection/>
    <SectionTwo/>
  </div>
);
