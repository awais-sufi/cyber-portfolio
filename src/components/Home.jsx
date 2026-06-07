import { useScrollReveal } from "../hooks/useScrollReveal";
import "../styles/Home.css";

const SOCIALS = [
  {
    icon: "fa-brands fa-github",
    href: "https://github.com/awais-sufi",
    label: "GitHub",
  },
  {
    icon: "fa-brands fa-linkedin",
    href: "https://www.linkedin.com/in/awaisali-exe1",
    label: "LinkedIn",
  },
  {
    icon: "fa-brands fa-whatsapp",
    href: "https://wa.me/923356620397",
    label: "WhatsApp",
  },
];

const STATS = [
  { number: "MERN", label: "Full Stack" },
  { number: "PERN", label: "PostgreSQL Apps" },
  { number: "Next", label: "Modern Web" },
];

const STACK = [
  "MERN",
  "PERN",
  "React Native",
  "Next.js",
  "Payload CMS",
  "Supabase",
  "Firebase",
  "React",
];

export default function Home() {
  const left = useScrollReveal({ threshold: 0.05 });
  const right = useScrollReveal({ threshold: 0.05 });

  return (
    <section className="home" id="home">
      <div className="home-parallax-layer" data-parallax="slow" />
      <div className="home-parallax-layer-2" data-parallax="med" />
      <div className="home-grid-lines" data-parallax="slow" />

      <div className="container">
        <div className="home-inner">
          <div
            className={`home-left reveal-left${left.visible ? " visible" : ""}`}
            ref={left.ref}
          >
            <div className="home-headline-block">
              <p className="home-role-label">Software Engineering</p>
              <h1 className="home-headline">
                Building Modern
                <br />
                <span className="blue-word">Full-Stack</span> Apps
                <br />
                for Real Users
              </h1>
            </div>
            <p className="home-desc">
              I'm a software engineering student focused on practical web and
              mobile products using MERN, PERN, React Native, Next.js, Payload
              CMS, Supabase, and Firebase.
            </p>
            <div className="home-stack" aria-label="Technology stack">
              {STACK.map((item) => (
                <span key={item} className="home-stack-pill">
                  {item}
                </span>
              ))}
            </div>
            <div className="home-stats">
              {STATS.map((s, i) => (
                <div key={s.label} className="home-stat">
                  <span className="home-stat-number">{s.number}</span>
                  <span className="home-stat-label">{s.label}</span>
                  {i < STATS.length - 1 && <span className="stat-divider" />}
                </div>
              ))}
            </div>
            <div className="home-cta">
              <a href="#contact" className="btn-primary">
                Get Started <i className="fa-solid fa-arrow-right" />
              </a>
              <a href="#skills" className="btn-ghost">
                Learn More
              </a>
            </div>
            <div className="home-socials">
              <span className="home-socials-label">Follow</span>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  aria-label={s.label}
                >
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div
            className={`home-right reveal-right${right.visible ? " visible" : ""}`}
            ref={right.ref}
          >
            <div className="profile-section">
              <div className="profile-avatar-wrap" data-parallax="reverse">
                <div className="profile-ring" />
                <div className="profile-circle">
                  <img
                    src="/profile.jpeg"
                    alt="Awais Ali"
                    className="profile-img"
                  />
                </div>
              </div>
              <div className="profile-info">
                <h2 className="profile-name">Awais Ali</h2>
                <p className="profile-title">Software Engineering Student</p>
                <div className="profile-badges">
                  <div className="profile-badge">
                    <i className="fa-solid fa-laptop-code" />
                    <span>Open to Work</span>
                  </div>
                  <div className="profile-badge">
                    <i className="fa-solid fa-layer-group" />
                    <span>MERN · PERN · Next.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
