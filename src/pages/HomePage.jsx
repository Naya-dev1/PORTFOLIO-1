import React from "react";
import Home from "../components/Home";
import Projects from "../components/Projects";
import AboutPreview from "../components/AboutPreview";
import Contact from "../components/Contact";

const HomePage = () => {
  return (
    <div className="">
      <Home />
      <Projects />
      <AboutPreview />
      <Contact />
    </div>
  );
};

export default HomePage;
