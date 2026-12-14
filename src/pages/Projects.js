import React from "react";
import Showcase from "../components/Showcase";
import "../styles/Projects.css";

export const Projects = () => {
  return (
    <div className="projects-page">
      <section className="projects-hero">
        <div className="container">
          <h1>Things I've built</h1>
        </div>
      </section>

      <div className="container">
        <Showcase />
      </div>
    </div>
  );
};
