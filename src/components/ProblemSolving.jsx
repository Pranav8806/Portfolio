import { motion } from "framer-motion";
import { Code, ExternalLink, Github } from "lucide-react";
import "./ProblemSolving.css";

const TOPICS = [
  "Data Structures",
  "Algorithms",
  "Competitive Programming",
  "Binary Search",
  "Linked Lists",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Recursion",
  "Backtracking",
  "Sliding Window",
  "Two Pointer",
  "Sorting & Searching",
];

export default function ProblemSolving() {
  return (
    <section id="problem-solving" className="section problem-solving">
      <div className="container problem-solving__inner">
        <div className="problem-solving__text">
          <span className="eyebrow">Problem Solving</span>
          <h2 className="section-heading">
            Practicing <span className="gradient-text">DSA</span>, one pattern at a time
          </h2>
          <p className="section-sub">
            I actively work through core data structures and algorithmic
            patterns to build strong problem-solving fundamentals for
            interviews and competitive programming.
          </p>

          <div className="problem-solving__actions">
            <a
              href="https://leetcode.com/u/Pranav8806/"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              View My LeetCode
            </a>
            <a
              href="https://github.com/Pranav8806/DSA"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost"
            >
              <Github size={16} />
              View My DSA Repository
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="problem-solving__panel glass"
        >
          <div className="problem-solving__panel-head">
            <Code size={16} />
            <span>topics.json</span>
          </div>
          <ul className="problem-solving__topics">
            {TOPICS.map((topic, i) => (
              <motion.li
                key={topic}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <span className="problem-solving__bullet" />
                {topic}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
