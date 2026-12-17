import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Trophy, Target, Cpu, BrainCircuit } from "lucide-react";
import "./Achievements.css";

const STATS = [
  {
    icon: Trophy,
    value: 500,
    suffix: "+",
    label: "LeetCode Problems Solved",
  },
  {
    icon: Target,
    value: 700,
    suffix: "+",
    label: "Problems Solved Across Platforms",
  },
  {
    icon: Cpu,
    value: null,
    display: "C++",
    label: "DSA & Competitive Programming",
  },
  {
    icon: BrainCircuit,
    value: null,
    display: "AI/ML/DL/RAG",
    label: "Machine Learning & Data Projects",
  },
];

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setDisplay(to);
      return;
    }

    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });

    return () => controls.stop();
  }, [isInView, to]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <div className="achievements__header">
          <span className="eyebrow">Achievements</span>
          <h2 className="section-heading">
            My <span className="gradient-text">Coding Milestones</span>
          </h2>
          <p className="section-sub achievements__note">
            A summary of my progress in problem solving and coding practice,
            based on my own tracked records.
          </p>
        </div>

        <div className="achievements__grid">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="achievement-card glass"
              >
                <div className="achievement-card__icon">
                  <Icon size={20} />
                </div>
                <div className="achievement-card__value gradient-text">
                  {stat.value !== null ? (
                    <Counter to={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.display
                  )}
                </div>
                <p className="achievement-card__label">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
