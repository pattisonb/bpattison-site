import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import {
  FeaturedProject,
  ProjectsData,
  ElsewhereLinks,
} from "./ProjectsData";
import "../styles/Showcase.css";

// the feature panel, the project rows and the outside links, shared by Home and Projects
const Showcase = () => {
  const f = FeaturedProject;

  return (
    <div className="showcase">
      <a
        className="feature"
        href={f.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="feature-name">
          <img src={f.logo} alt="" />
          {f.title}
        </span>
        <h2 className="feature-line">{f.blurb}</h2>
        <span className="feature-cta">
          {f.cta} <FaArrowUpRightFromSquare />
        </span>
        <img className="feature-art" src={f.logo} alt="" aria-hidden="true" />
      </a>

      <ul className="project-rows">
        {ProjectsData.map((p) => (
          <li key={p.title}>
            <Link to={p.href} className="project-row">
              <h3 className="project-row-title">{p.title}</h3>
              <p className="project-row-blurb">{p.blurb}</p>
              <span className="project-row-cta">
                {p.cta} <FaArrowRight />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="elsewhere">
        {ElsewhereLinks.map((l) => (
          <span key={l.title}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.title} <FaArrowUpRightFromSquare />
            </a>{" "}
            {l.note}
          </span>
        ))}
      </p>
    </div>
  );
};

export default Showcase;
