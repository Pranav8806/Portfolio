import { motion } from "framer-motion";
import { Github, Linkedin, Code2, BarChart3, Mail, Phone, ArrowUpRight } from "lucide-react";
import "./Contact.css";

const LINKS = [
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Pranav8806",
    href: "https://github.com/Pranav8806",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/pranav-sharma-1a6706375",
    href: "https://www.linkedin.com/in/pranav-sharma-1a6706375",
  },
  {
    icon: Code2,
    label: "LeetCode",
    value: "leetcode.com/u/Pranav8806",
    href: "https://leetcode.com/u/Pranav8806/",
  },
  {
    icon: BarChart3,
    label: "Codolio",
    value: "codolio.com/profile/Pranav8806",
    href: "https://codolio.com/profile/Pranav8806/devStats",
  },
  {
    icon: Mail,
    label: "Email",
    value: "pranavps8806@gmail.com",
    href: "mailto:pranavps8806@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9459137527",
    href: "tel:+919459137527",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="contact__panel glass"
        >
          <div className="contact__intro">
            <span className="eyebrow">Let&apos;s Connect</span>
            <h2 className="section-heading">
              Let&apos;s Build <span className="gradient-text">Something Together</span>
            </h2>
            <p className="section-sub">
              I&apos;m always interested in learning, building, collaborating,
              and exploring new opportunities.
            </p>
          </div>

          <div className="contact__grid">
            {LINKS.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="contact__card"
                >
                  <div className="contact__card-icon">
                    <Icon size={18} />
                  </div>
                  <div className="contact__card-text">
                    <span className="contact__card-label">{link.label}</span>
                    <span className="contact__card-value">{link.value}</span>
                  </div>
                  <ArrowUpRight size={16} className="contact__card-arrow" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
