import { motion } from "framer-motion";
import { GraduationCap, Code2, BrainCircuit, Database, Sparkles } from "lucide-react";
import profileImg from "../assets/profile.jpg";
import "./About.css";

const INTERESTS = [
  "Data Structures & Algorithms",
  "Competitive Programming",
  "Frontend Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Analysis",
  "Problem Solving",
];

const ICONS = [Code2, BrainCircuit, Database, Sparkles];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="about__text"
        >
          <span className="eyebrow">About Me</span>
          <h2 className="section-heading">
            Turning problems into <span className="gradient-text">structured solutions</span>
          </h2>

          <p className="about__lead">
            I&apos;m Pranav Sharma, a Computer Science &amp; Engineering student
            specializing in Artificial Intelligence and Machine Learning at
            Jaypee University of Information Technology.
          </p>

          <p className="about__body">
            I enjoy working across Data Structures &amp; Algorithms, Competitive
            Programming, Frontend Development, Artificial Intelligence, Machine
            Learning, Data Analysis, and Problem Solving — approaching every
            project with a mix of structured thinking and hands-on building.
          </p>

          <ul className="about__interests" aria-label="Areas of interest">
            {INTERESTS.map((interest, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <motion.li
                  key={interest}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.05 * i }}
                >
                  <Icon size={14} />
                  {interest}
                </motion.li>
              );
            })}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="about__edu-card glass"
          >
            <div className="about__edu-icon">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="about__edu-title">
                B.Tech CSE — Artificial Intelligence &amp; Machine Learning
              </p>
              <p className="about__edu-sub">
                Jaypee University of Information Technology
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="about__portrait-wrap"
        >
          <div className="about__portrait-frame">
            <img
              src={profileImg}
              alt="Portrait of Pranav Sharma"
              className="about__portrait-img"
              loading="lazy"
            />
          </div>
          <div className="about__portrait-badge glass">
            <span className="about__portrait-badge-dot" />
            Shimla, Himachal Pradesh, India
          </div>
        </motion.div>
      </div>
    </section>
  );
}
