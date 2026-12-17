import { ArrowRight, Download } from "lucide-react";
import "./Hero.css";

export default function Hero() {
  // the laptop tilts toward the mouse or finger
  const tilt = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 20}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - box.top) / box.height) * 14}deg`);
  };

  return (
    <section id="home" className="hero" onPointerMove={tilt} onPointerDown={tilt}>
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__badge">B.Tech CSE (AI &amp; ML) • JUIT, Waknaghat</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span>Pranav Sharma</span>
          </h1>
          <p className="hero__desc">
            A developer exploring AI, Machine Learning and Problem Solving. I love building useful
            projects and learning new technologies.
          </p>
          <div className="hero__actions">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Projects <ArrowRight size={18} />
            </button>
            <a className="btn btn-ghost" href="/Pranav_Sharma_Resume.pdf" download>
              <Download size={18} /> Download Resume
            </a>
          </div>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="orbit" />
          <div className="orbit orbit--two" />
          <div className="laptop">
            <div className="laptop__screen">&lt;/&gt;</div>
            <div className="laptop__base" />
          </div>
        </div>
      </div>
    </section>
  );
}
