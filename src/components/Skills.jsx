import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Layers,
  Wrench,
} from "lucide-react";
import { skillCategories } from "../data/skills";
import "./Skills.css";

const CATEGORY_ICONS = {
  programming: Code2,
  web: Globe,
  data: Database,
  "ai-ml": BrainCircuit,
  "core-cs": Layers,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills__header">
          <span className="eyebrow">Tech Stack</span>
          <h2 className="section-heading">
            Tools I build <span className="gradient-text">with</span>
          </h2>
          <p className="section-sub">
            A practical toolkit spanning core programming, frontend web
            development, data work, and AI/ML — grounded in what I actively
            use and ship.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((cat, i) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="skill-card glass"
              >
                <div className="skill-card__top">
                  <div className="skill-card__icon">
                    <Icon size={19} />
                  </div>
                  <span className="skill-card__tag">{cat.tag}</span>
                </div>
                <h3 className="skill-card__title">{cat.label}</h3>
                <div className="skill-card__items">
                  {cat.items.map((item) => (
                    <span key={item} className="skill-card__pill">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
