import { Github, Linkedin, Code2 } from "lucide-react";
import "./Footer.css";

const SOCIALS = [
  { icon: Github, href: "https://github.com/Pranav8806", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/pranav-sharma-1a6706375",
    label: "LinkedIn",
  },
  {
    icon: Code2,
    href: "https://leetcode.com/u/Pranav8806/",
    label: "LeetCode",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          © {new Date().getFullYear()} Pranav Sharma. Built with React &amp; JavaScript.
        </p>
        <ul className="footer__socials">
          {SOCIALS.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                >
                  <Icon size={17} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
