import { useEffect, useRef, useState } from "react";
import { projects } from "../data/portfolio";
import "./Projects.css";

function ProjectCard({ project, index, featured }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * 10, y: cx * -10 });
  };

  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className={`project-card glass-card reveal ${featured ? "featured" : ""}`}
      style={{
        transitionDelay: `${index * 120}ms`,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: tilt.x === 0 ? "all 600ms var(--transition)" : "transform 80ms ease",
        background: project.gradient,
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {featured && (
        <div className="featured-badge">
          <span className="featured-dot" />
          Featured Project
        </div>
      )}

      <div className="project-thumbnail">
        <span className="project-initials">
          {project.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}
        </span>
        <div className="project-glow" />
      </div>

      <div className="project-body">
        <div className="project-client">{project.client}</div>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tech.map((t, i) => (
            <span className="tag" key={i}>{t}</span>
          ))}
        </div>

        {project.github &&                                               <div className="project-links">
          <a href={project.github || "#"} className="btn btn-ghost project-btn" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>}
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <p className="section-label">03. Work</p>
        <h2 className="section-title">
          Things I've <span className="gradient-text">Built</span>
        </h2>

        <div className="projects-layout">
          {featured && <ProjectCard project={featured} index={0} featured />}
          <div className="projects-grid">
            {rest.map((p, i) => (
              <ProjectCard key={i} project={p} index={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
