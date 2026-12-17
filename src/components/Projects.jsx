import { motion } from "framer-motion";
import { Github, ExternalLink, Ban } from "lucide-react";
import { projects } from "../data/projects";
import "./Projects.css";

const CATEGORY_STYLE = {
  "AI / ML": "cat-ai",
  Cybersecurity: "cat-security",
  "C++": "cat-cpp",
  "Data Analysis": "cat-data",
  DSA: "cat-dsa",
  "Frontend Development": "cat-web",
};

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="projects__header">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-heading">
            Projects that <span className="gradient-text">solve real problems</span>
          </h2>
          <p className="section-sub">
            A mix of AI/ML experiments, a cybersecurity classifier, DSA work in
            C++, and applied data analysis — each built to sharpen a different
            part of the stack.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={`project-card project-card--${project.accent}`}
            >
              <div className="project-card__sweep" aria-hidden="true" />
              <div className="project-card__top">
                <span
                  className={`project-card__category ${CATEGORY_STYLE[project.category] || ""}`}
                >
                  {project.category}
                </span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t} className="project-card__tech-pill">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-card__actions">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost btn-sm project-card__github"
                  >
                    <Github size={15} />
                    View Code
                  </a>
                ) : (
                  <span className="project-card__github project-card__github--disabled">
                    <Ban size={15} />
                    Code Private
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-sm project-card__demo"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
