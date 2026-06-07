import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import "../styles/Skills.css";

const PROFICIENCY = [
    { icon: "fa-brands fa-react", name: "React & Component UI", pct: 88 },
    {
        icon: "fa-solid fa-layer-group",
        name: "MERN / PERN Full-Stack Apps",
        pct: 84
    },
    { icon: "fa-solid fa-mobile-screen", name: "React Native", pct: 78 },
    { icon: "fa-solid fa-forward", name: "Next.js Applications", pct: 82 },
    {
        icon: "fa-solid fa-database",
        name: "Supabase / Firebase",
        pct: 80
    },
    {
        icon: "fa-solid fa-boxes-stacked",
        name: "Payload CMS",
        pct: 76
    }
];

const CATEGORIES = [
    {
        icon: "fa-brands fa-react",
        name: "Frontend",
        tags: [
            "React",
            "Next.js",
            "JavaScript",
            "Responsive UI",
            "Component Design"
        ]
    },
    {
        icon: "fa-solid fa-server",
        name: "Backend",
        tags: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "Auth",
            "Server Logic"
        ]
    },
    {
        icon: "fa-solid fa-database",
        name: "Databases & BaaS",
        tags: [
            "MongoDB",
            "PostgreSQL",
            "Supabase",
            "Firebase",
            "Firestore"
        ]
    },
    {
        icon: "fa-solid fa-mobile-screen",
        name: "Mobile & CMS",
        tags: [
            "React Native",
            "Payload CMS",
            "Headless CMS",
            "Cross-Platform Apps"
        ]
    }
];

const TOOLS = [
    { icon: "fa-brands fa-react", name: "React" },
    { icon: "fa-solid fa-forward", name: "Next.js" },
    { icon: "fa-brands fa-node-js", name: "Node.js" },
    { icon: "fa-solid fa-server", name: "Express.js" },
    { icon: "fa-solid fa-leaf", name: "MongoDB" },
    { icon: "fa-solid fa-database", name: "PostgreSQL" },
    { icon: "fa-solid fa-layer-group", name: "MERN" },
    { icon: "fa-solid fa-layer-group", name: "PERN" },
    { icon: "fa-solid fa-mobile-screen", name: "React Native" },
    { icon: "fa-solid fa-boxes-stacked", name: "Payload CMS" },
    { icon: "fa-solid fa-bolt", name: "Supabase" },
    { icon: "fa-solid fa-fire", name: "Firebase" }
];

function SkillBar({ icon, name, pct, visible, delay }) {
    return (
        <div
            className="skill-bar-item"
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="skill-bar-meta">
                <span className="skill-bar-name">
                    <i className={icon} />
                    {name}
                </span>
                <span className="skill-bar-pct">{pct}%</span>
            </div>
            <div className="skill-bar-track">
                <div
                    className="skill-bar-fill"
                    style={{ width: visible ? `${pct}%` : "0%" }}
                />
            </div>
        </div>
    );
}

export default function Skills() {
    const [barsVisible, setBarsVisible] = useState(false);
    const barsRef = useRef(null);
    const header = useScrollReveal();
    const leftCol = useScrollReveal();
    const rightCol = useScrollReveal();
    const toolsRow = useScrollReveal();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setBarsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (barsRef.current) observer.observe(barsRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="section skills" id="skills">
            <div className="skills-bg-layer" data-parallax="slow" />
            <div className="skills-bg-layer-2" data-parallax="med" />
            <div className="skills-bg-img" data-parallax="fast">
                <img src="/skill.jpg" alt="" aria-hidden="true" />
            </div>

            <div className="container">
                <div
                    className={`skills-header reveal${header.visible ? " visible" : ""}`}
                    ref={header.ref}
                >
                    <p className="section-label">What I Do</p>
                    <h2 className="section-title">Skills & Expertise</h2>
                    <p className="section-desc">
                        A practical software engineering stack for building
                        responsive interfaces, APIs, databases, mobile apps,
                        and CMS-backed products.
                    </p>
                </div>

                <div className="skills-layout">
                    <div
                        className={`skills-proficiency reveal-left${leftCol.visible ? " visible" : ""}`}
                        ref={leftCol.ref}
                    >
                        <div ref={barsRef}>
                            {PROFICIENCY.map((s, i) => (
                                <SkillBar
                                    key={s.name}
                                    icon={s.icon}
                                    name={s.name}
                                    pct={s.pct}
                                    visible={barsVisible}
                                    delay={i * 100}
                                />
                            ))}
                        </div>
                    </div>

                    <div
                        className={`skills-categories reveal-right${rightCol.visible ? " visible" : ""}`}
                        ref={rightCol.ref}
                    >
                        {CATEGORIES.map((cat, i) => (
                            <div
                                key={cat.name}
                                className="skill-cat-card"
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                <div className="skill-cat-top">
                                    <div className="skill-cat-icon">
                                        <i className={cat.icon} />
                                    </div>
                                    <span className="skill-cat-name">
                                        {cat.name}
                                    </span>
                                </div>
                                <div className="skill-tag-list">
                                    {cat.tags.map(tag => (
                                        <span key={tag} className="skill-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    className={`tools-block reveal${toolsRow.visible ? " visible" : ""}`}
                    ref={toolsRow.ref}
                >
                    <p className="tools-block-title">
                        <i className="fa-solid fa-screwdriver-wrench" /> Stack &
                        Tools
                    </p>
                    <div className="tools-row">
                        {TOOLS.map((tool, i) => (
                            <span
                                key={tool.name}
                                className="tool-pill"
                                style={{ transitionDelay: `${i * 50}ms` }}
                            >
                                <i className={tool.icon} />
                                {tool.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
