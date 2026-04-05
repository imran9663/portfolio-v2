import { useEffect, useRef } from "react";
import { certifications } from "../data/portfolio";
import "./Certifications.css";

export default function Certifications() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".cert-card").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
    <section className="section" id="certifications" ref={ref}>
      <div className="container">
        <p className="section-label">05. Credentials</p>
        <h2 className="section-title">
          Certifications &amp; <span className="gradient-text">Badges</span>
        </h2>

        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <div className="cert-card glass-card" key={i}>
              <div className="cert-hologram" />
              <div className="cert-icon">{cert.icon}</div>
              <div className="cert-body">
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-name">{cert.name}</div>
              </div>
              <div className="cert-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
