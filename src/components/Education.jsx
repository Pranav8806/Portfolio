import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import "./Education.css";

const SUBJECTS = [
  "Computer Science",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Structures",
  "Algorithms",
  "Database Systems",
  "Object-Oriented Programming",
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="education__header">
          <span className="eyebrow">Education</span>
          <h2 className="section-heading">Academic timeline</h2>
        </div>

        <div className="education__timeline">
          <div className="education__line" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="education__item"
          >
            <div className="education__dot" />
            <div className="education__card glass">
              <div className="education__card-icon">
                <GraduationCap size={20} />
              </div>
              <div className="education__card-body">
                <h3>Jaypee University of Information Technology</h3>
                <p className="education__degree">
                  B.Tech — Computer Science &amp; Engineering (AI &amp; ML)
                </p>
                <div className="education__meta">
                  <p className="education__location">
                    <MapPin size={13} />
                    Waknaghat, Himachal Pradesh
                  </p>
                  <span className="education__cgpa">CGPA: 8.83</span>
                </div>
                <p className="education__desc">
                  Studying core Computer Science alongside Artificial
                  Intelligence and Machine Learning — including Data
                  Structures, Algorithms, Database Systems, and Object-Oriented
                  Programming.
                </p>
                <div className="education__subjects">
                  {SUBJECTS.map((s) => (
                    <span key={s} className="education__subject-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
