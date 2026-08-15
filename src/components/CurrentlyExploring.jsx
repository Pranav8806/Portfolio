import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import "./CurrentlyExploring.css";

const TOPICS = [
  "Dynamic Programming",
  "System Design",
  "Deep Learning",
  "Advanced Data Structures",
];

export default function CurrentlyExploring() {
  return (
    <section id="currently-exploring" className="currently-exploring">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="currently-exploring__bar glass"
        >
          <div className="currently-exploring__icon">
            <Compass size={16} />
          </div>
          <p className="currently-exploring__text">
            <span className="currently-exploring__label">Currently Exploring:</span>
            {TOPICS.map((topic, i) => (
              <span key={topic} className="currently-exploring__topic">
                {topic}
                {i < TOPICS.length - 1 && (
                  <span className="currently-exploring__dot" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
