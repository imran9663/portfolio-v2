import { useEffect, useRef } from "react";
import { experience, education } from "../data/portfolio";
import "./Experience.css";

export default function Experience() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".tl-item").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="container">
        <p className="section-label">04. Journey</p>
        <h2 className="section-title">
          Experience &amp; <span className="gradient-text">Education</span>
        </h2>

        <div className="timeline">
          <div className="timeline-spine" />

          {experience.map((exp, i) => (
            <div className={`tl-item ${i % 2 === 0 ? "left" : "right"}`} key={i}>
              <div className="tl-dot">
                <span className={exp.type === "current" ? "dot-active" : "dot-past"} />
              </div>

              <div className="tl-card glass-card">
                <div className="tl-header">
                  <div className="tl-company-badge">
                    {exp.company.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="tl-company">{exp.company}</div>
                    <div className="tl-role">{exp.role}</div>
                  </div>
                </div>

                <div className="tl-meta">
                  <span className="tl-period">{exp.period}</span>
                  <span className="tl-sep">·</span>
                  <span className="tl-duration">{exp.duration}</span>
                </div>

                <ul className="tl-bullets">
                  {exp.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>

                <div className="tl-tags">
                  {exp.tags.map((t, ti) => (
                    <span className="tag" key={ti}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education */}
          {education.map((edu, i) => (
            <div className={`tl-item ${(experience.length + i) % 2 === 0 ? "left" : "right"}`} key={`edu-${i}`}>
              <div className="tl-dot">
                <span className="dot-edu" />
              </div>

              <div className="tl-card glass-card tl-edu">
                <div className="tl-header">
                  <div className="tl-company-badge tl-edu-badge">🎓</div>
                  <div>
                    <div className="tl-company">{edu.institution}</div>
                    <div className="tl-role">{edu.degree}</div>
                  </div>
                </div>
                <div className="tl-meta">
                  <span className="tl-period">{edu.period}</span>
                  <span className="tl-sep">·</span>
                  <span className="tl-duration">{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
