import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Showcase from "../components/Showcase";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-title">
            Hi, I'm Brian.{" "}
            <span>I work with data, and I build small things on the side.</span>
          </h1>

          <div className="hero-buttons">
            <a
              href="mailto:brian@glendaleanalytics.com"
              className="btn btn-primary"
            >
              Email me
            </a>
            <a
              href="https://github.com/pattisonb/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/brian-pattison/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaLinkedinIn /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="home-work" id="projects">
        <div className="container">
          <Showcase />
        </div>
      </section>
    </div>
  );
}

export default Home;
